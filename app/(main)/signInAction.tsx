"use server"
import { signIn } from "@/auth"
import { redirect } from "next/navigation"

export default async function () {
    "use server"
//   await signIn()
//   beta版auth.jsのbugの原因でcallback url機能使えません
    await redirect('/login')
}