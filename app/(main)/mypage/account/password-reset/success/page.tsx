import SuccessScreen from "@/components/SuccessScreen";

export const instant = false;

export default function PasswordResetSuccessPage() {
    return (
        <SuccessScreen
            msg="パスワードを変更しました。"
            buttonMsg="設定に戻る"
            backUrl="/mypage/account"
        />
    );
}
