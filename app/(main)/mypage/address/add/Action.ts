"use server"

import { ActionFormDataError } from "@/lib/ActionErrors"
import { auth } from "@/auth"
import { balance_transac_type } from "@/generated/prisma/enums"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { Prisma } from "@/generated/prisma/client"

export default async function (formData: FormData) {
    const _formData = Object.fromEntries(formData)
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId)
        redirect("/login")

    prisma.user.update({
        where: { id: thisUserId },
        data: {
            balance: { increment: amount }
        }
    })
        ,
        prisma.balance_transac.create({
            data: {
                id: crypto.randomUUID(),
                type: balance_transac_type.topup,
                amount: amount,
                user_id: thisUserId
            }
        })
    revalidatePath("/mypage/address", "page")
    revalidatePath("/item/[id]/buy", "page")
    redirect("delete/success")
}