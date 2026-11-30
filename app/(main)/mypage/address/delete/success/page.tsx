
import SuccessScreen from "@/components/SuccessScreen";

export const instant = false
export default async function () {
    return (
        <SuccessScreen msg={`住所を削除しました。`} buttonMsg="一覧に戻る" backUrl="/mypage/address"/>
    )
}