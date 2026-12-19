"use server"

import { signIn } from "@/auth"
import { AuthError } from "next-auth"
import z from "zod"

export async function loginAction(
    _previousState: string | true | null,
    formData: FormData
): Promise<string | true | null> {
    if (!z.object({ "email": z.email().max(512), "password": z.string().max(128) }).validate(Object.fromEntries(formData)))
        return "入力をチェックしてください。"
    try {
        await signIn("credentials", {
            email: formData.get("email"),
            password: formData.get("password"),
            redirect: false
        })
        return true
    } catch (error) {
        if (error instanceof AuthError)
            return "メールアドレスかパスワードが正しくありません。"
        throw error
    }
}
