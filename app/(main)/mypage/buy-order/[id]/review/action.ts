"use server";

import { auth } from "@/auth";
import { order_status } from "@/generated/prisma/enums";
import { ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors";
import prisma from "@/lib/prisma";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import { getValidUserOrRedirect } from "@/utils/helpers";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import z from "zod";

const reviewSchema = z.object({
    order_id: z.uuid(),
    received: z.literal("true"),
    rating: z.coerce.number().int().min(1).max(5),
});

export default async function reviewAction(_: unknown, formData: FormData) {
    const session = await auth()
    const userId = (await getValidUserOrRedirect()).id

    const parsed = reviewSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) throw new ActionFormDataError()

    const order = await prisma.order.findFirst({
        where: { id: parsed.data.order_id, user_id: userId },
        select: { id: true, status: true, delivery_status: true, rating: true },
    });
    if (!order) return new ActionUnprocessableError

    const sentOrder = orderDeliveryStatusConfig.sent.order;
    if (order.status !== order_status.paid ||
        orderDeliveryStatusConfig[order.delivery_status].order < sentOrder
        || order.rating !== null)
        return new ActionUnprocessableError

    await prisma.order.update({
        where: { id: order.id, user_id: userId },
        data: {
            rating: parsed.data.rating,
            status: order_status.completed,
        },
    })

    revalidatePath(`/mypage/buy-order`, "layout")
    redirect(`/mypage/buy-order/${order.id}`)
}
