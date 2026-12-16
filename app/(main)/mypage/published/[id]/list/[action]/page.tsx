import Form from "./Form"
import { notFound } from "next/navigation"
import z from "zod"

export const instant = false

export default async function PublishedItemListActionPage({
    params,
}: {
    params: Promise<{ id: string, action: string }>
}) {
    const awaitedParams = await params
    if (!z.object({ id: z.uuid(), action: z.enum(["list", "unlist"]) }).safeParse(awaitedParams).success) notFound()

    return (
        <Form
            action={awaitedParams.action}
            item_id={awaitedParams.id}
        />
    )
}
