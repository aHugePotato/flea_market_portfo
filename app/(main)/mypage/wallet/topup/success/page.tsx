
import SuccessScreen from "@/components/SuccessScreen";

export const instant = false
export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams

    return (
        <SuccessScreen msg={`${awaitedSearchParams.amount}円のチャージが成功しました。`} buttonMsg="財布に戻る" backUrl="/mypage/wallet"/>
    )
}