"use server"

import { auth } from "@/auth"
import { balance_transac_type, item_status, order_status, Prisma } from "@/generated/prisma/client"
import prisma from "@/lib/prisma"
import { getValidUserOrRedirect } from "@/utils/helpers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const addressSchema = z.object({
    item_id: z.uuid(),
    address: z.uuid(),
    payment_method: z.enum(["balance", "credit_card"]),
})

export default async function buyAction(previousState: unknown, formData: FormData) {
    const session = await auth()
    const thisUser = await getValidUserOrRedirect(session)
    const thisUserId = thisUser.id

    const parsed = addressSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success)
        return { message: "入力データに問題があります。" }
    const { item_id, address: address_id, payment_method } = parsed.data

    let orderId: string | null = null
    try {
        //transaction 1: アイテムをロックしオーダー作る
        await prisma.$transaction(
            async (tx) => {
                const thisItem = await tx.item.findUnique({ where: { id: item_id } })
                if (!thisItem || thisItem.status !== item_status.listed || thisItem.user_id === thisUserId)
                    throw new Error("item_unavailable")

                const thisAddress = await tx.address.findFirst({
                    where: { id: address_id, user_id: thisUserId }
                })
                if (!thisAddress)
                    throw new Error("invalid_address")

                const orderTotal = thisItem.price + thisItem.shipping_fee
                const payout = Math.floor(orderTotal * 9 / 10)

                await tx.item.update({
                    where: { id: item_id },
                    data: { status: item_status.sold }
                })

                const newOrderId = crypto.randomUUID()
                await tx.order.create({
                    data: {
                        id: newOrderId,
                        item_id: thisItem.id,
                        item_name: thisItem.name,
                        item_total: thisItem.price,
                        shipping_fee: thisItem.shipping_fee,
                        payout,
                        user_id: thisUserId,
                        seller_id: thisItem.user_id,
                        balance_pay_amount: payment_method === "balance" ? orderTotal : 0,
                        extern_pay_amount: payment_method === "credit_card" ? orderTotal : 0,
                        address_postal: thisAddress.postal_code,
                        last_name: thisAddress.last_name,
                        first_name: thisAddress.first_name,
                        phone: thisAddress.phone,
                        address1: thisAddress.address1,
                        address2: thisAddress.address2,
                        address3: thisAddress.address3,
                        status: order_status.pending,
                    }
                })
                orderId = newOrderId
            },
            { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
        )
    } catch (e) {
        let message = "エラーが発生しました。"
        if (e instanceof Error) {
            if (e.message == "item_unavailable")
                message = "この商品は今購入出来ません。"
        }
        return { message: message }
    }

    if (!orderId) return { message: "エラーが発生しました。" }
    try {
        //transaction 2: 支払う
        await prisma.$transaction(
            async (tx) => {
                const pendingOrder = await tx.order.findUnique({
                    where: { id: orderId! }
                })
                if (!pendingOrder)
                    throw new Error()
                const orderTotal = pendingOrder.item_total + pendingOrder.shipping_fee

                if (payment_method === "balance") {
                    await tx.user.update({
                        where: { id: thisUserId, balance: { gte: orderTotal } },
                        data: { balance: { decrement: orderTotal } }
                    })

                    await tx.balance_transac.create({
                        data: {
                            id: crypto.randomUUID(),
                            amount: orderTotal,
                            order_id: orderId,
                            type: balance_transac_type.buy,
                            user_id: thisUserId,
                        }
                    })
                }

                await tx.order.update({
                    where: { id: orderId! },
                    data: { status: order_status.paid }
                })
            },
            { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
        )
    } catch (e) {
        //transaction 3: アイテムを戻す、orderを削除
        try {
            await prisma.$transaction(
                async (tx) => {
                    const deletedOrder = await tx.order.delete({
                        where: { id: orderId!, user_id: thisUserId, status: order_status.pending }
                    })
                    await tx.item.update({
                        where: { id: item_id,},
                        data: { status: item_status.listed }
                    })
                },
                { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
            )
        } catch { /*元のエラーメッセージか返されるように */ }
        return { message: "支払いが失敗しました。" }
    }

    revalidatePath("/mypage", "layout")
    revalidatePath("/item/[id]", "layout")
    redirect(`/item/${item_id}/buy/success`)
}
