import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z from "zod";

import { auth } from "@/auth";
import { LineClampTypography, OutlinedGrayCardButton, PrimaryCardButton, StatusChip } from "@/components/CustomMuiComponents";
import { order_delivery_status } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import redirectToLogin from "@/lib/redirectToLogin";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import orderStatusConfig from "@/lib/type-config/orderStatusConfig";
import { dateToDateString } from "@/utils/helpers";

export const instant = false;

export default async function BuyOrderDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const session = await auth();
    const sessionUser = session?.user ?? null;
    if (!sessionUser) await redirectToLogin();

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
        },
    });
    if (!order) notFound();

    const imageUrl = order.item.item_img.length
        ? `${process.env.R2_URL}${order.item.item_img[0].object_id}`
        : "/img/no_image.jpg";
    const orderStatus = orderStatusConfig[order.status];
    const deliveryStatus = orderDeliveryStatusConfig[order.delivery_status];

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            py: "25px", px: { xs: "15px", md: "50px" }
        }}>
            <Box sx={{ width: "100%", maxWidth: "900px", minWidth: 0 }}>
                <Typography component="h1" variant="h6" sx={{ mb: "20px" }}>
                    注文詳細
                </Typography>

                <Box sx={{
                    border: "1px solid",
                    borderColor: "borderGray.main",
                    borderRadius: "8px",
                    p: { xs: "15px", md: "20px" },
                }}>
                    <Box sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1fr auto" },
                        gap: "15px",
                    }}>
                        <Box>
                            <Box sx={{ display: "grid", gridTemplateColumns: "auto 1fr", columnGap: "10px" }}>
                                <Box sx={{ position: "relative", width: "120px", height: "120px", borderRadius: "4px", overflow: "hidden" }}>
                                    <Image src={imageUrl} alt="商品写真" fill loading="eager" style={{ objectFit: "cover" }} sizes="120px" />
                                </Box>
                                <Box sx={{ minWidth: 0 }}>
                                    <LineClampTypography>
                                        {order.item_name}
                                    </LineClampTypography>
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
                            {0 ?
                                <Typography sx={{ color: "grey", }}>
                                    発送をお待ちください。
                                </Typography> :
                                <>
                                    <PrimaryCardButton type="button" sx={{}}>
                                        受け取りと評価
                                    </PrimaryCardButton>
                                    <OutlinedGrayCardButton type="button" sx={{}}>
                                        配達状況をみる
                                    </OutlinedGrayCardButton>
                                </>}
                        </Box>
                    </Box>
                </Box>

                <Box sx={{
                    mt: "15px",
                    borderRadius: "8px",
                    p: { xs: 0, md: "15px" },
                }}>
                    <Typography component="h2" sx={{ fontWeight: "500", mb: "15px", fontSize: "1.1em" }}>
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
                            <Typography sx={{ fontWeight: "600", mb: "5px" }}>支払い方法</Typography>
                            {order.balance_pay_amount > 0 && <Typography>残高: ￥{order.balance_pay_amount}</Typography>}
                            {order.extern_pay_amount > 0 && <Typography>外部決済: ￥{order.extern_pay_amount}</Typography>}
                        </Box>
                        <Box>
                            <Typography sx={{ fontWeight: "600", mb: "5px" }}>金額明細</Typography>
                            <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px" }}><Typography>商品代金</Typography><Typography>￥{order.total}</Typography></Box>
                            <Box sx={{ display: "flex", justifyContent: "space-between", gap: "15px", mt: "5px", fontWeight: "600" }}>
                                <Typography sx={{ fontWeight: "600" }}>合計</Typography>
                                <Typography sx={{ fontWeight: "600" }}>￥{order.total}</Typography>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
