import SuccessScreen from "@/components/SuccessScreen";

export default async function AddressAddSuccessPage() {
    return (
        <SuccessScreen msg={"住所を登録しました。"} buttonMsg={"一覧に戻る"} backUrl="/mypage/address"/>
    )
}
