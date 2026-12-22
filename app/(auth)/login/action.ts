"use server"

import { signIn } from "@/auth"
import { AuthError } from "next-auth"
import z from "zod"

export default async function action(
    _previousState: string | true | null,
    formData: FormData
): Promise<string | true | null> {
    const parsed = z.discriminatedUnion("provider_id",
        [
            z.object({
                "provider_id": z.literal("credentials"),
                "email": z.email().max(512), "password": z.string().min(1).max(128)
            }),
            z.object({
                "provider_id": z.enum(["google"]),
                "callbackUrl": z.string().max(2048).optional()
            }),
        ]).safeParse(Object.fromEntries(formData))
    if (!parsed.success)
        return "入力をチェックしてください。"
    const providerId = parsed.data.provider_id

    try {
        if (providerId == "credentials")
            await signIn("credentials", {
                email: formData.get("email"),
                password: formData.get("password"),
                redirect: false
            })
        else if (providerId == "google") {
            const callbackUrl = parsed.data.callbackUrl
            await signIn("google", {
                redirectTo: typeof callbackUrl === "string" ? callbackUrl : "/"
            })
        }
        return true
    } catch (error) {
        if (error instanceof AuthError)
            if (providerId == "credentials")
                return "メールアドレスかパスワードが正しくありません。"
            else if (providerId == "google")
                return "ログインが失敗しました。"

        throw error
    }
}
