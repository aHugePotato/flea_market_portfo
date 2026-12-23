"use server"

import { ActionFormDataError } from "@/lib/ActionErrors"
import { auth } from "@/auth"
import { balance_transac_type } from "@/generated/prisma/enums"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { Prisma } from "@/generated/prisma/client"
import { headers } from "next/headers"
import { getValidUserOrRedirect } from "@/utils/helpers"

export default async function topupWalletAction(formData: FormData) {
    let _amount = formData.get("amount") as string, payment_method = formData.get("payment_method") as string
    let amount: number
    const thisUserId = (await getValidUserOrRedirect(await auth())).id
    if ((amount = Number(_amount)) < 100)
        throw new ActionFormDataError("invalid amount")

    await prisma.$transaction(
        [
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
        ],
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
    );

    revalidatePath("/mypage", "layout")
    revalidatePath("/item/[id]/buy", "page")
    const referer = (await headers()).get("referer")
    const callbackUrl = referer ? (new URLSearchParams((new URL(referer).searchParams))).get("callback") : null
    redirect(`/mypage/wallet/topup/success?amount=${amount}${callbackUrl ? "&callback=" + encodeURIComponent(callbackUrl) : ""}`)
}
