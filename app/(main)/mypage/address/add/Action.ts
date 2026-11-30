"use server"

import { ActionFormDataError } from "@/lib/ActionErrors"
import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const addressSchema = z.object({
    last_name: z.string().trim().min(1, "Last name is required").max(32),
    first_name: z.string().trim().min(1, "First name is required").max(32),
    phone: z.string().regex(/^\d{5,11}$/, "Phone number must contain 10 or 11 digits"),
    postal_code: z.string().regex(/^\d{7}$/, "Postal code must contain 7 digits").transform(Number),
    address1: z.string().trim().min(1).max(64),
    address2: z.string().trim().min(1).max(64),
    address3: z.string().trim().min(1).max(64),
})

export default async function (formData: FormData) {
    const session = await auth()
    const thisUserId = session?.user?.id
    if (!thisUserId)
        redirect("/login")

    const parsed = addressSchema.safeParse(Object.fromEntries(formData))

    if (!parsed.success)
        throw new ActionFormDataError(parsed.error.issues[0]?.message)

    const address = parsed.data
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
            address_name: `${address.address1}${address.address2}`.slice(0, 64),
        },
    })
    revalidatePath("/mypage/address", "page")
    revalidatePath("/item/[id]/buy", "page")
    redirect("/mypage/address")
}
