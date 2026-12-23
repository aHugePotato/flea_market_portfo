import ConfirmScreen from "@/components/ConfirmScreen"
import deleteAction from "./deleteAction"

export const instant = false

export default async function DeleteAddressPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    return (
        <ConfirmScreen
            name={String(awaitedSearchParams.address_name ?? "")}
            id={String(awaitedSearchParams.address_id ?? "")}
            deleteAction={deleteAction}
            cancelUrl="/mypage/address"
        />
    )
}
