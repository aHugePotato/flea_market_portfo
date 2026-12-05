"use server"

import { ActionFormDataError } from "@/lib/ActionErrors"
import { auth } from "@/auth"
import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import z from "zod"

const addressSchema = z.object({

})

export default async function (previousState: any, formData: FormData) {
    const session = await auth()
    const sessionUser = session?.user
    if (!sessionUser)
        redirect("/login")
    const thisUser = prisma.user.findUnique({ where: { id: sessionUser.id } })
    if (!thisUser)
        redirect("/login")

}
