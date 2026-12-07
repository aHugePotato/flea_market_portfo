import SuccessScreen from "@/components/SuccessScreen";

export const instant = false;

export default async function ReviewSuccessPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    return (
        <SuccessScreen
            msg="受け取りが成功しました。"
            buttonMsg="戻る"
            backUrl={`/mypage/buy-order/${id}`}
        />
    );
}
