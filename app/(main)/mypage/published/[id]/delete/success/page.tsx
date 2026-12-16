
import SuccessScreen from "@/components/SuccessScreen";

export default async function DeletePublishedItemSuccessPage() {
    return (
        <SuccessScreen msg={`アイテムを削除しました。`} buttonMsg="一覧に戻る" backUrl="/mypage/published"/>
    )
}