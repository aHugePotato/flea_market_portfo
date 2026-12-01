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
            addressName={String(awaitedSearchParams.address_name ?? "")}
            addressId={String(awaitedSearchParams.address_id ?? "")}
            deleteAction={deleteAction}
        />
    )
}
