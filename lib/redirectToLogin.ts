import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function redirectToLogin(callback?: string) {
    const referer = (await headers()).get("referer")
    let to: string | null = null
    if (referer) {
        let refererURL = new URL(referer)
        to = encodeURIComponent(refererURL.pathname)
        to += encodeURIComponent(refererURL.search)
    } else if (callback)
        to = callback
    redirect(`/login${to ? "?callback=" + to : ""}`)
}