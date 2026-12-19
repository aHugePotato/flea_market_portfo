import type { Metadata } from "next";
import { auth } from "@/auth";
import { getValidUser } from "@/utils/helpers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import SignupForm from "./SignupForm";

export const metadata: Metadata = {
    title: "会員登録",
    description: "会員登録ページ",
}

export const instant = false

export default async function SignupPage() {
    await connection()
    if (await getValidUser(await auth())) redirect("/mypage")

    return <SignupForm />
}
