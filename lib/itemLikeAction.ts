"use server"
import { auth } from "@/auth"
import { ActionAuthError } from "./ActionErrors"
import prisma from "./prisma"
import { Prisma } from "../generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import redirectToLogin from "./redirectToLogin"

export default async function (formData: FormData) {
    let item_id = formData.get("item_id") as string, item_like_id = formData.get("item_like_id") as string
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId) {
        await redirectToLogin()
    }
    if (item_like_id)
        try {
            await prisma.item_like.delete({
                where: {
                    id: item_like_id
                }
            })
        } catch (e) {
            if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code == "P2025"))
                throw e
        }
    if (!item_like_id && item_id) {
        try {
            await prisma.item_like.create({
                data: {
                    id: crypto.randomUUID(),
                    item_id: item_id,
                    user_id: thisUserId!
                }
            })
        } catch (e) {
            if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code == "P2002"))
                throw e
        }
    }
    revalidatePath("/","page")
    revalidatePath("/item/[id]", "page")
    revalidatePath("/search", "page")
    revalidatePath("/mypage/favorite", "page")
}