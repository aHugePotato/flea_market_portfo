"use server"
import { auth } from "@/auth"
import { ActionAuthError, ActionFormDataError, ActionUnprocessableError } from "@/lib/ActionErrors"
import prisma from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getValidUserOrRedirect } from "@/utils/helpers"

export default async function deleteAddressAction(formData: FormData) {
    const address_id = formData.get("id") as string
    const thisUserId = (await getValidUserOrRedirect(await auth())).id
    if (!address_id)
        throw new ActionFormDataError()
    await prisma.address.deleteMany({//deletemany:レコードなくてもエラーが出ないように
        where: {
            id: address_id, user_id: thisUserId
        }
    })
    revalidatePath("/mypage/address", "page")
    revalidatePath("/item/[id]/buy", "page")
    redirect("/mypage/address/delete/success")
}
