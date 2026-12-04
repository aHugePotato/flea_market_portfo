import ConfirmScreen from "@/components/ConfirmScreen"
import deleteAction from "./deleteAction"

export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    return (
        <ConfirmScreen
            name={"アイテム"}
            id={String(awaitedSearchParams.item_id) ?? ""}
            deleteAction={deleteAction}
            cancelUrl="/mypage/item"
        />
    )
}
