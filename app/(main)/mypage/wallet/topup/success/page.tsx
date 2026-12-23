
import SuccessScreen from "@/components/SuccessScreen";

export const instant = false
export default async function WalletTopupSuccessPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams

    return (
        <SuccessScreen msg={`${awaitedSearchParams.amount}円のチャージが成功しました。`}
            buttonMsg={awaitedSearchParams.callback ? "戻る" : "財布に戻る"}
            backUrl={awaitedSearchParams.callback ? String(awaitedSearchParams.callback) : "/mypage/wallet"} />
    )
}
