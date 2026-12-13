"use server"

import { signIn } from "@/auth"
import { AuthError } from "next-auth"

export async function loginAction(
    _previousState: string | true | null,
    formData: FormData
): Promise<string | true | null> {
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
