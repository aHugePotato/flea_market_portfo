import ConfirmScreen from "@/components/ConfirmScreen"
import Form from "./Form"

export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    return (
        <Form
            action={String(awaitedSearchParams.action) ?? ""}
            item_id={String(awaitedSearchParams.item_id) ?? ""}
        />
    )
}
