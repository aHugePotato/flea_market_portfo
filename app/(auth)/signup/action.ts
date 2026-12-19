"use server"

import { signIn } from "@/auth"
import prisma from "@/lib/prisma"
import { Prisma } from "@/generated/prisma/client"
import * as bcrypt from "bcrypt-ts"
import z from "zod"
import { AuthError } from "next-auth"

const signupSchema = z.object({
    email: z.string().trim().max(512).pipe(z.email()),
    name: z.string().trim().min(1).max(64),
    password: z.string().min(8),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
})

export default async function signupAction(
    _previousState: string | true | null,
    formData: FormData
): Promise<string | true | null> {
    const parsed = signupSchema.safeParse(Object.fromEntries(formData))
    if (!parsed.success)
        return "入力内容を確認してください。"

    const { email, name, password } = parsed.data

    const pwd_hash = await bcrypt.hash(password, 10)
    try {
        await prisma.user.create({
            data: {
                id: crypto.randomUUID(),
                email,
                name,
                pwd_hash,
            },
        })
    } catch (error) {
        if (error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === "P2002")
            return "このメールアドレスは既に登録されています。"
        throw error
    }


    try {
        await signIn("credentials", {
            email,
            password,
            redirect: false
        })
        return true
    } catch (error) {
        if (error instanceof AuthError)
            return "アカウントを作成しましたが、ログインできませんでした。"
        throw error
    }
    return true
}
