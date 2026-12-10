import { signOut } from "@/auth"
import prisma from "@/lib/prisma"
import redirectToLogin from "@/lib/redirectToLogin"
import { Session } from "next-auth"

export function dateToDateString(dateObj: Date) {
    dateObj = new Date(dateObj)
    dateObj.setHours(dateObj.getHours() + 9)
    return `${dateObj.getFullYear()}/${dateObj.getMonth() + 1}/${dateObj.getDate()}`
}

/**ユーザーをdbから取り出す。有効ユーザーがなければredirect*/
export async function getValidUserOrRedirect(session?: Session | null | undefined) {
    const thisUser = await getValidUser(session)
    if (!thisUser)
        await redirectToLogin()
    return thisUser!
}

export async function getValidUser(session?: Session | null | undefined) {
    const sessionUser = session?.user
    if (!sessionUser)
        return null
    const thisUser = await prisma.user.findUnique({ where: { id: sessionUser!.id } })
    if (!thisUser) 
        return null
    return thisUser!
}