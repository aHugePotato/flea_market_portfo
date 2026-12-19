import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z from "zod";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { LineClampTypography, OutlinedGrayCardButton, PrimaryCardButton, StatusChip } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink";
import prisma from "@/lib/prisma";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import orderStatusConfig from "@/lib/type-config/orderStatusConfig";
import { dateToDateString, getValidUserOrRedirect } from "@/utils/helpers";
import { order_delivery_status, order_status } from "@/generated/prisma/enums";

export const instant = false;

export default async function BuyOrderDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const sessionUser = await getValidUserOrRedirect(await auth());

    const awaitedParams = await params;
    if (!z.object({ id: z.uuid() }).validate(awaitedParams)) notFound();

    const order = await prisma.order.findFirst({
        where: { id: awaitedParams.id, user_id: sessionUser!.id },
        include: {
            item: {
                select: {
                    id: true,
                    item_img: {
                        select: { object_id: true },
                        orderBy: { order: "asc" },
                        take: 1,
                    },
                },
            },
            user_order_seller_idTouser: {
                select: { id: true, name: true },
            },
        },
    });
    if (!order) notFound();

    const seller = order.user_order_seller_idTouser;
    const item = order.item;

    const imageUrl = item?.item_img.length
        ? `${process.env.R2_URL}${item.item_img[0].object_id}`
        : "/img/no_image.jpg";
    const orderStatus = orderStatusConfig[order.status];
    const deliveryStatus = orderDeliveryStatusConfig[order.delivery_status];
    const canReview = order.status === order_status.paid &&
        orderDeliveryStatusConfig[order.delivery_status].order >= orderDeliveryStatusConfig.sent.order &&
        order.rating === null;

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            pt: "10px", pb: "25px", px: { xs: "5px", md: "50px" }
        }}>
            <Box sx={{ width: "100%", maxWidth: "900px", minWidth: 0 }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative", mt: "0px", }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href="/mypage/buy-order" hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>
                        注文
                    </Typography>
                </Box>
                <Box sx={{ px: "10px" }}>
                    <Box sx={{
                        mt: "20px", p: { xs: "15px", md: "20px" },
                        border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px",
                        display: "grid", gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
                        gap: "15px",
                    }}>
                        <Box>
                            <Box sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: "10px" }}>
                                <Box sx={{ position: "relative", width: "120px", height: "120px", borderRadius: "4px", overflow: "hidden" }}>
                                    <Image src={imageUrl} alt="商品写真" fill loading="eager" style={{ objectFit: "cover" }} sizes="120px" />
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <LineClampTypography>{order.item_name}</LineClampTypography>
                                    <Typography sx={{ color: "priceRed.main", mt: "6px" }}>￥{order.total}</Typography>
                                </Box>
                            </Box>

                            <Typography sx={{ color: "grey", mt: "25px" }}>
                                購入日: <Typography component="span" sx={{ color: "black" }}>{dateToDateString(order.createdAt)}</Typography>
                            </Typography>
                            <Box sx={{ display: "flex", gap: "6px", flexWrap: "wrap", mt: "8px" }}>
                                <StatusChip label={orderStatus.text} sx={{ backgroundColor: orderStatus.color, color: orderStatus.textColor }} />
                                <StatusChip label={deliveryStatus.text} sx={{ backgroundColor: deliveryStatus.color, color: deliveryStatus.textColor }} />
                            </Box>
                        </Box>
                        <Box sx={{
                            display: "flex",
                            flexDirection: { xs: "row", md: "column" },
                            justifyContent: { xs: "flex-end", md: "center" },
                            gap: "6px",
                            alignItems: { md: "stretch" },
                            height: "fit-content",
                            minHeight: { md: "120px" }
                        }}>
                            {(order.delivery_status === order_delivery_status.not_sent) ?
                                <Typography sx={{ color: "grey", mb: "10px" }}>
                                    発送をお待ちください。
                                </Typography> :
                                <>
                                    {canReview &&
                                        <NLink href={`/mypage/buy-order/${order.id}/review`} style={{ display: "block" }}>
                                            <PrimaryCardButton type="button" sx={{ width: "100%" }}>
                                                受け取りと評価
                                            </PrimaryCardButton>
                                        </NLink>}
                                    <NLink href={`/mypage/buy-order/${order.id}/tracking`} style={{ display: "block" }}>
                                        <OutlinedGrayCardButton type="button" sx={{ width: "100%" }}>
                                            配達状況を見る
                                        </OutlinedGrayCardButton>
                                    </NLink>
                                </>}
                            {item &&
                                <NLink href={`/item/${item.id}`} style={{ display: "block" }}>
                                    <OutlinedGrayCardButton type="button" sx={{ width: "100%", whiteSpace: "nowrap" }}>
                                        商品ページ
                                    </OutlinedGrayCardButton>
                                </NLink>}
                        </Box>
                    </Box>

                    <Box sx={{
                        mt: "20px",
                        borderRadius: "8px",
                        p: { xs: "10px", md: "15px" },
                    }}>
                        <Typography component="h2" sx={{ fontWeight: "500", fontSize: "1.1em", mb: "5px" }}>
                            出品者
                        </Typography>
                        {seller ?
                            <Box sx={{ color: "linkBlue.main", width: "fit-content" }}>
                                <NLink href={`/user/${seller.id}`} style={{ color: "inherit" }}>
                                    {seller.name}
                                </NLink>
                            </Box> :
                            <Typography sx={{ color: "grey" }}>削除されました</Typography>}
                        <Typography component="h2" sx={{ fontWeight: "500", mt: "20px", mb: "15px", fontSize: "1.1em" }}>
                            注文情報
                        </Typography>
                        <Box sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
                            gap: { xs: "15px", md: "30px" },
                        }}>
                            <Box>
                                <Typography sx={{ fontWeight: "600", mb: "5px" }}>配送先</Typography>
                                <Typography>{order.last_name} {order.first_name}</Typography>
                                <Typography>〒{order.address_postal}</Typography>
                                <Typography>{order.address1}{order.address2}{order.address3}</Typography>
                                <Typography>電話番号: {order.phone}</Typography>
                            </Box>
                            <Box>
                                <Typography sx={{ fontWeight: "600", mb: "5px" }}>お支払い方法</Typography>
                                {order.balance_pay_amount > 0 && <Typography>残高: ￥{order.balance_pay_amount}</Typography>}
                                {order.extern_pay_amount > 0 && <Typography>外部決済: ￥{order.extern_pay_amount}</Typography>}
                            </Box>
                            <Box>
                                <Typography sx={{ fontWeight: "600", mb: "5px" }}>金額明細</Typography>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px" }}><Typography>商品代金</Typography><Typography>￥{order.total}</Typography></Box>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px", fontWeight: "600" }}>
                                    <Typography sx={{ fontWeight: "600" }}>合計</Typography>
                                    <Typography sx={{ fontWeight: "600" }}>￥{order.total}</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
