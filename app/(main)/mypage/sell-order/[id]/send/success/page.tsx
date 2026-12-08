import SuccessScreen from "@/components/SuccessScreen";

export const instant = false;

export default async function SendItemSuccessPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    return <SuccessScreen msg="商品を発送しました。" backUrl={`/mypage/sell-order/${id}`} />;
}
