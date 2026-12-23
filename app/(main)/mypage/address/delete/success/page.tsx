
import SuccessScreen from "@/components/SuccessScreen";

export default async function AddressDeleteSuccessPage() {
    return (
        <SuccessScreen msg={`住所を削除しました。`} buttonMsg="一覧に戻る" backUrl="/mypage/address"/>
    )
}