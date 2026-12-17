import SuccessScreen from "@/components/SuccessScreen";

export const instant = false

export default function PublishedAddSuccessPage() {
    return (
        <SuccessScreen
            msg="出品が成功しました。"
            buttonMsg="一覧に戻る"
            backUrl="/mypage/published"
            backStep={-1}
        />
    )
}
