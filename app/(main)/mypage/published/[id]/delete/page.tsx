import ConfirmScreen from "@/components/ConfirmScreen"
import deleteAction from "./deleteAction"
import { notFound } from "next/navigation"
import z from "zod"

export const instant = false

export default async function DeletePublishedItemPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const awaitedParams = await params
    if (!z.object({ id: z.uuid() }).safeParse(awaitedParams).success) notFound()

    return (
        <ConfirmScreen
            name={"アイテム"}
            id={awaitedParams.id}
            deleteAction={deleteAction}
            cancelUrl="/mypage/published"
        />
    )
}
