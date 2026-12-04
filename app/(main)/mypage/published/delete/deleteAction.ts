"use server"
import { auth } from "@/auth"
import { ActionAuthError, ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"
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
    await prisma.item.deleteMany({//deletemany:レコードなくてもエラーが出ないように
        where: {
            id: id, user_id: thisUserId
        }
    })
    revalidatePath("/mypage/published", "page")
    revalidatePath("/item/[id]", "layout")
    redirect("delete/success")
}