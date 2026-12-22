"use server"

import { auth } from "@/auth"
import { balance_transac_type, order_status, Prisma } from "@/generated/prisma/client"
import { ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig"
import { getValidUserOrRedirect } from "@/utils/helpers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const reviewSchema = z.object({
    order_id: z.uuid(),
    received: z.literal("true"),
    rating: z.coerce.number().int().min(1).max(5),
})

export default async function reviewAction(_: unknown, formData: FormData) {
    const session = await auth()
    const userId = (await getValidUserOrRedirect(session)).id

    const parsed = reviewSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) throw new ActionFormDataError()

    const orderId = await prisma.$transaction(async (tx) => {
        const order = await tx.order.findFirst({
            where: { id: parsed.data.order_id, user_id: userId },
            select: {
                id: true,
                payout: true,
                status: true,
                delivery_status: true,
                rating: true,
                seller_id: true,
            },
        })
        if (!order) throw new ActionUnprocessableError("注文が見つかりません。")

        const sentOrder = orderDeliveryStatusConfig.sent.order
        if (order.status !== order_status.paid ||
            orderDeliveryStatusConfig[order.delivery_status].order < sentOrder ||
            order.rating !== null)
            throw new ActionUnprocessableError("この注文は受け取り評価できません。")

        const sellerId = order.seller_id
        if (!sellerId || sellerId === userId)
            throw new ActionUnprocessableError("販売者を確認できません。")

        await tx.user.update({
            where: { id: sellerId },
            data: {
                balance: { increment: order.payout },
                review_sum: { increment: parsed.data.rating },
                review_count: { increment: 1 },
            },
        })
        await tx.balance_transac.create({
            data: {
                id: crypto.randomUUID(),
                amount: order.payout,
                order_id: order.id,
                type: balance_transac_type.sell,
                user_id: sellerId,
            },
        })
        await tx.order.update({
            where: { id: order.id, user_id: userId, status: order_status.paid, rating: null },
            data: { rating: parsed.data.rating, status: order_status.completed },
        })

        return order.id
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable })

    revalidatePath("/mypage/buy-order", "layout")
    redirect(`/mypage/buy-order/${orderId}/review/success`)
}
