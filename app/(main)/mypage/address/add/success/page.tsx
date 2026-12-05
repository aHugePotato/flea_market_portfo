import SuccessScreen from "@/components/SuccessScreen";

export const instant = false

export default async function AddressAddSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    return (
        <SuccessScreen msg={"住所を登録しました。"}
            buttonMsg={awaitedSearchParams.callback ? "戻る" : "一覧に戻る"}
            backUrl={awaitedSearchParams.callback ? String(awaitedSearchParams.callback) : "/mypage/address"} />
    )
}
