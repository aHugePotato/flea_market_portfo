import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { getValidUser } from "@/utils/helpers";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { connection } from "next/server";

export const metadata: Metadata = {
    title: "ログイン",
    description: "ログインページ",
}

export const instant = false

export default async function LoginPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    await connection()
    if(await getValidUser(await auth())) redirect("/mypage")
    const awaitedSearchParams = await searchParams
    const callback = awaitedSearchParams.callback
    const callbackUrl = typeof callback === "string" ? callback : "/"

    return <LoginForm callbackUrl={callbackUrl} />
}
