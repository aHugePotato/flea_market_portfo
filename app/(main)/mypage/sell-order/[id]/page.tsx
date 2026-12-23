import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z from "zod";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { LineClampTypography, GrayCardButton, PrimaryCardButton, StatusChip } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink";
import prisma from "@/lib/prisma";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import orderStatusConfig from "@/lib/type-config/orderStatusConfig";
import { dateToDateString, getValidUserOrRedirect } from "@/utils/helpers";
import { order_delivery_status } from "@/generated/prisma/enums";

export const instant = false;

export default async function SellOrderDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const sessionUser = await getValidUserOrRedirect(await auth());

    const awaitedParams = await params;
    if (!z.object({ id: z.uuid() }).validate(awaitedParams)) notFound();

    const order = await prisma.order.findFirst({
        where: {
            id: awaitedParams.id,
            seller_id: sessionUser!.id,
        },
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
            user: {
                select: { id: true, name: true },
            },
        },
    });
    if (!order) notFound();

    const buyer = order.user;
    const item = order.item;

    const imageUrl = item?.item_img.length
        ? `${process.env.R2_URL}${item.item_img[0].object_id}`
        : "/img/no_image.jpg";
    const orderStatus = orderStatusConfig[order.status];
    const deliveryStatus = orderDeliveryStatusConfig[order.delivery_status];
    const orderTotal = order.item_total + order.shipping_fee;

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            pt: "10px", pb: "25px", px: { xs: "5px", md: "50px" }
        }}>
            <Box sx={{ width: "100%", maxWidth: "900px", minWidth: 0 }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative", mt: "0px" }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href="/mypage/sell-order" hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>
                        注文
                    </Typography>
                </Box>

                <Box sx={{ px: "10px" }}>
                    <Box sx={{
                        mt: "20px", p: { xs: "15px", md: "20px" },
                        border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px",
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
                        gap: "15px",
                    }}>
                        <Box>
                            <Box sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: "10px" }}>
                                <Box sx={{ position: "relative", width: "120px", height: "120px", borderRadius: "4px", overflow: "hidden" }}>
                                    <Image src={imageUrl} alt="商品画像" fill loading="eager" style={{ objectFit: "cover" }} sizes="120px" />
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <LineClampTypography>{order.item_name}</LineClampTypography>
                                    <Typography sx={{ color: "priceRed.main", ml: "-0.15em", fontWeight: "600", mt: "6px" }}>￥{order.item_total}</Typography>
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
                            mt: "10px",
                            display: "flex", flexDirection: { xs: "row", md: "column" }, flexWrap: "wrap",
                            justifyContent: { xs: "flex-end", md: "center" },
                            gap: "6px",
                            alignItems: { md: "stretch" },
                            height: "fit-content",
                            minHeight: { md: "120px" }
                        }}>
                            {order.delivery_status === order_delivery_status.not_sent ?
                                <PrimaryCardButton LinkComponent={NLink} href={`/mypage/sell-order/${order.id}/send`}>
                                    商品を発送する
                                </PrimaryCardButton> :
                                <>
                                    <GrayCardButton LinkComponent={NLink} href={`/mypage/sell-order/${order.id}/tracking`}>
                                        配送状況を見る
                                    </GrayCardButton>
                                </>}
                            {item &&
                                <GrayCardButton LinkComponent={NLink} href={`/item/${item.id}`} sx={{ whiteSpace: "nowrap" }}>
                                    商品ページ
                                </GrayCardButton>}
                        </Box>
                    </Box>

                    <Box sx={{
                        mt: "20px",
                        borderRadius: "8px",
                        p: { xs: "10px", md: "15px" },
                    }}>
                        <Typography component="h2" sx={{ fontWeight: "500", fontSize: "1.1em", mb: "5px" }}>
                            購入者
                        </Typography>
                        {buyer ?
                            <Box sx={{ color: "linkBlue.main", width: "fit-content" }}>
                                <NLink href={`/user/${buyer.id}`} style={{ color: "inherit" }}>
                                    {buyer.name}
                                </NLink>
                            </Box> :
                            <Typography sx={{ color: "grey" }}>削除されました</Typography>
                        }
                        <Typography component="h2" sx={{ mt: "20px", fontWeight: "500", mb: "15px", fontSize: "1.1em" }}>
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
                                <Typography sx={{ fontWeight: "600", mb: "5px" }}>金額</Typography>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px" }}><Typography>商品代金</Typography><Typography>￥{order.item_total}</Typography></Box>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px" }}><Typography>送料</Typography><Typography>￥{order.shipping_fee}</Typography></Box>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px", fontWeight: "600" }}>
                                    <Typography>合計</Typography>
                                    <Typography>￥{orderTotal}</Typography>
                                </Box>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px" }}>
                                    <Typography>取引手数料</Typography>
                                    <Typography>￥{orderTotal - order.payout}</Typography>
                                </Box>
                                <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px", fontWeight: "600" }}>
                                    <Typography sx={{ fontWeight: "600" }}>収益</Typography>
                                    <Typography sx={{ fontWeight: "600" }}>￥{order.payout}</Typography>
                                </Box>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
