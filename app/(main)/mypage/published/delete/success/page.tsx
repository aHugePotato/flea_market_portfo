
import SuccessScreen from "@/components/SuccessScreen";

export default async function () {
    return (
        <SuccessScreen msg={`アイテムを削除しました。`} buttonMsg="一覧に戻る" backUrl="/mypage/address"/>
    )
}