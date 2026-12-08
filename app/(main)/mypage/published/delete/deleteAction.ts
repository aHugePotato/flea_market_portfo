"use server"
import { auth } from "@/auth"
import { ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { order_status, Prisma } from "@/generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import redirectToLogin from "@/lib/redirectToLogin"

export default async function (formData: FormData) {
    const id = formData.get("id") as string
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId) {
        await redirectToLogin()
    }
    if (!id)
        throw new ActionFormDataError()

    await prisma.$transaction(async (tx) => {
        const uncompletedOrder = await tx.order.findFirst({
            where: {
                item_id: id,
                status: { in: [order_status.pending, order_status.paid] },
            },
            select: { id: true },
        })
        if (uncompletedOrder)
            throw new ActionUnprocessableError()

        await tx.item.delete({
            where: {
                id: id, user_id: thisUserId
            }
        })
    }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable })
    revalidatePath("/mypage/published", "page")
    revalidatePath("/item/[id]", "layout")
    redirect("/mypage/published/delete/success")
}
