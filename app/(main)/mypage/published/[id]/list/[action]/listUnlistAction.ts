"use server"
import { auth } from "@/auth"
import { ActionAuthError, ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { item_status, Prisma } from "@/generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getValidUserOrRedirect } from "@/utils/helpers"

export default async function listUnlistAction(formData: FormData) {
    const item_id = formData.get("item_id") as string
    const action = formData.get("action") as string
    const thisUserId = (await getValidUserOrRedirect(await auth())).id
    if (!item_id)
        throw new ActionFormDataError()
    await prisma.$transaction(
        [prisma.item.updateMany({//deletemany:レコードなくてもエラーが出ないように
            where: {
                id: item_id, user_id: thisUserId, status: { in: [item_status.listed, item_status.unlisted] }
            },
            data: { status: action === "list" ? item_status.listed : item_status.unlisted }
        })],
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    )

    revalidatePath("/mypage", "layout")
    revalidatePath("/", "page")
    revalidatePath("/item/[id]", "layout")
    redirect(`/mypage/published/${item_id}/list/${action === "list" ? "list" : "unlist"}/success`)
}
