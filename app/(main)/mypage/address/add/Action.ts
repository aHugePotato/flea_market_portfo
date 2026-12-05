"use server"

import { ActionFormDataError } from "@/lib/ActionErrors"
import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"
import { headers } from "next/headers"

const addressSchema = z.object({
    last_name: z.string().trim().min(1).max(32),
    first_name: z.string().trim().min(1).max(32),
    phone: z.string().regex(/^\d{5,11}$/),
    postal_code: z.string().regex(/^\d{7}$/).transform(Number),
    address1: z.string().trim().min(1).max(64),
    address2: z.string().trim().min(1).max(64),
    address3: z.string().trim().min(1).max(64),
    address_name: z.string().trim().min(1).max(64),
    default: z.literal("true").optional()
})

export default async function (previousState: any, formData: FormData) {
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId)
        redirect("/login")
    let error: object | null = null

    try {
        const parsed = addressSchema.safeParse(Object.fromEntries(formData))
        if (!parsed.success)
            throw new ActionFormDataError(parsed.error.issues[0]?.message)

        const address = parsed.data
        await prisma.$transaction(
            async (tx) => {
                if (address.default)
                    await prisma.address.updateMany({
                        data: { default: false },
                        where: {
                            user_id: thisUserId
                        }
                    })
                await prisma.address.create({
                    data: {
                        id: crypto.randomUUID(),
                        postal_code: address.postal_code,
                        address1: address.address1,
                        address2: address.address2,
                        address3: address.address3,
                        user_id: thisUserId,
                        last_name: address.last_name,
                        first_name: address.first_name,
                        phone: address.phone,
                        address_name: address.address_name,
                        default: address.default ? true : false
                    },
                })
            }
        )
    } catch (e) { error = { message: "" } }
    revalidatePath("/mypage/address", "page")
    revalidatePath("/item/[id]/buy", "page")
    if (error)
        return error
    else {
        const referer = (await headers()).get("referer")
        const callbackUrl = referer ? (new URLSearchParams((new URL(referer).searchParams))).get("callback") : null
        redirect(`/mypage/address/add/success${callbackUrl ? "?callback=" + encodeURIComponent(callbackUrl) : ""}`)
    }
}
