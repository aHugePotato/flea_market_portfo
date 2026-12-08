"use server"

import { auth } from "@/auth"
import { order_delivery_status, order_status } from "@/generated/prisma/client"
import { ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { getValidUserOrRedirect } from "@/utils/helpers"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const sendItemSchema = z.object({
    order_id: z.uuid(),
    sent: z.literal("true"),
    tracking_number: z.preprocess(
        (value) => typeof value === "string" && value.trim() === "" ? null : value,
        z.string().trim().max(35).nullable().optional(),
    ),
})

export default async function sendItemAction(_: unknown, formData: FormData) {
    const session = await auth()
    const sellerId = (await getValidUserOrRedirect(session)).id
    const parsed = sendItemSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success) throw new ActionFormDataError()

    const order = await prisma.order.findFirst({
        where: { id: parsed.data.order_id, seller_id: sellerId },
        select: { id: true, status: true, delivery_status: true },
    })
    if (!order) throw new ActionUnprocessableError("注文が見つかりません。")
    if (order.status !== order_status.paid || order.delivery_status !== order_delivery_status.not_sent)
        throw new ActionUnprocessableError("この注文は発送できません。")

    await prisma.order.update({
        where: { id: order.id, seller_id: sellerId, delivery_status: order_delivery_status.not_sent },
        data: {
            delivery_status: order_delivery_status.sent,
            tracking_number: parsed.data.tracking_number ?? null,
        },
    })

    revalidatePath("/mypage/sell-order", "layout")
    redirect(`/mypage/sell-order/${order.id}/send/success`)
}
