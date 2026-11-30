"use server"
import { auth } from "@/auth"
import { ActionAuthError, ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import redirectToLogin from "@/lib/redirectToLogin"

export default async function (formData: FormData) {
    const address_id = formData.get("address_id") as string
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId) {
        await redirectToLogin()
    }
    if (!address_id)
        throw new ActionFormDataError()
    const thisAddress = await prisma.address.findUnique({ where: { id: address_id! } })
    if (!thisAddress)
        return
    if (thisAddress.user_id != thisUserId)
        throw new ActionAuthError()
    await prisma.address.updateMany({
        data: { default: false },
        where: {
            user_id: thisUserId
        }
    })
    await prisma.address.update({
        data: { default: true },
        where: {
            id: address_id
        }
    })
    revalidatePath("/mypage/address", "page")
    revalidatePath("/item/[id]/buy", "page")
}