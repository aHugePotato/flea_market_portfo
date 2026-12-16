
import SuccessScreen from "@/components/SuccessScreen";

export default async function PublishedItemListSuccessPage() {
    return (
        <SuccessScreen msg={`成功しました。`} buttonMsg="一覧に戻る" backUrl="/mypage/published"/>
    )
}