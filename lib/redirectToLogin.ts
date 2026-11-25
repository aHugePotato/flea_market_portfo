import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function (callback?: string) {
    const referer = (await headers()).get("referer")
    const to = callback || (referer ? encodeURIComponent((new URL(referer)).pathname) : null)
    redirect(`/login${to ? "?callback=" + to : ""}`)
}