"use server"
import { signIn } from "@/auth"
import redirectToLogin from "@/lib/redirectToLogin"
import { redirect } from "next/navigation"

export default async function loginAction() {
    "use server"
    //   await signIn()
    //   最新版auth.jsのbugの原因でcallback url機能使えませんので自分でredirectToLoginで実装した。
    await redirectToLogin()
}