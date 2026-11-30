"use server"
import { auth } from "@/auth"
import { ActionAuthError, ActionUnprocessableError } from "./ActionErrors"
import prisma from "./prisma"
import { Prisma } from "../generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import redirectToLogin from "./redirectToLogin"

export default async function (formData: FormData) {
    const target_user_id = formData.get("target_user_id") as string, follow_id = formData.get("follow_id") as string
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId) {
        await redirectToLogin()
    }
    if(thisUserId===target_user_id)
        throw new ActionUnprocessableError()
    if (follow_id)
        try {
            await prisma.follow.delete({
                where: {
                    id: follow_id
                }
            })
        } catch (e) {
            if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code == "P2025"))
                throw e
        }
    if (!follow_id && target_user_id) {
        try {
            await prisma.follow.create({
                data: {
                    id: crypto.randomUUID(),
                    following: target_user_id,
                    follower: thisUserId!
                }
            })
        } catch (e) {
            if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code == "P2002"))
                throw e
        }
    }
    revalidatePath("/item/[id]", "page")
    revalidatePath("/user", "layout")
    revalidatePath("/mypage/follow", "page")
}