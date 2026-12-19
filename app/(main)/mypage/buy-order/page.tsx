import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Image from "next/image";
import { connection } from "next/server";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { auth } from "@/auth";
import NLink from "@/components/NLink";
import { LineClampTypography, StatusChip } from "@/components/CustomMuiComponents";
import Pagination from "@/components/Pagination";
import prisma from "@/lib/prisma";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import orderStatusConfig from "@/lib/type-config/orderStatusConfig";
import { dateToDateString, getValidUserOrRedirect } from "@/utils/helpers";
import BackLink from "@/components/BackLink";

import NavPanel from "../NavPanel";

export const instant = false;

const PerPage = 10;

export default async function BuyOrderPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const awaitedSearchParams = await searchParams;
    await connection();

    const sessionUser = await getValidUserOrRedirect(await auth());

    const curPage = Number(awaitedSearchParams.page || 1)

    const [orderCount, orders] = await Promise.all([
        prisma.order.count({ where: { user_id: sessionUser!.id } }),
        prisma.order.findMany({
            where: { user_id: sessionUser!.id },
            skip: (curPage - 1) * PerPage,
            take: PerPage,
            orderBy: { createdAt: "desc" },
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
        }),
    ]);

    const pageCount = Math.ceil(orderCount / PerPage);

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                minWidth: 0,
                width: "1080px",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", md: "auto 1fr" },
                gridTemplateRows: "1fr",
            }}>
                <NavPanel currentPage="buy-order" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" } }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "20px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            購入履歴
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box component="ul" sx={{
                            listStyle: "none",
                            p: 0,
                            m: 0,
                            "&>li:not(:first-child)": { mt: "15px" },
                        }}>
                            {orders.length ? orders.map((order) => {
                                const imageUrl = order.item?.item_img.length
                                    ? `${process.env.R2_URL}${order.item.item_img[0].object_id}`
                                    : "/img/no_image.jpg";

                                return (
                                    <Box component="li" key={order.id} sx={{
                                        border: "1px solid",
                                        borderColor: "borderGray.main",
                                        borderRadius: "8px",
                                        overflow: "hidden",
                                        "&:hover": { backgroundColor: "rgb(0 0 0 / 0.02)" },
                                    }}>
                                        <NLink href={`/mypage/buy-order/${order.id}`} style={{ display: "block", color: "inherit" }}>
                                            <Box sx={{
                                                display: "grid",
                                                gridTemplateAreas: { xs: "'item arrow' 'meta arrow'", md: "'item meta arrow'" },
                                                gridTemplateColumns: { xs: "1fr auto", md: "1fr auto auto" },
                                                columnGap: { xs: "10px", md: "20px" }, alignItems: "center",
                                                px: "12px", py: "12px",
                                            }}>
                                                <Box sx={{ gridArea: "item", display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px", minWidth: 0 }}>
                                                    <Box sx={{ position: "relative", borderRadius: "4px", overflow: "hidden", width: "100px", height: "100px" }}>
                                                        <Image src={imageUrl} alt="商品写真" fill loading="eager" style={{ objectFit: "cover" }} sizes="100px" />
                                                    </Box>
                                                    <Box sx={{ minWidth: 0 }}>
                                                        <LineClampTypography>
                                                            {order.item_name}
                                                        </LineClampTypography>
                                                        <Typography sx={{ color: "priceRed.main", mt: "6px" }}>
                                                            ￥{order.total}
                                                        </Typography>
                                                        <Typography sx={{ color: "grey" }}>
                                                            購入日: <Typography component="span" sx={{ color: "black" }}>{dateToDateString(order.createdAt)}</Typography>
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                                <Box sx={{
                                                    gridArea: "meta", pr: { md: "50px" }, mt: { xs: "12px", md: 0 },
                                                    display: "flex", flexDirection: { xs: "row", md: "column" }, gap: "6px"
                                                }}>
                                                    <StatusChip label={orderStatusConfig[order.status].text} sx={{
                                                        backgroundColor: orderStatusConfig[order.status].color,
                                                        color: orderStatusConfig[order.status].textColor,
                                                    }} />
                                                    <StatusChip label={orderDeliveryStatusConfig[order.delivery_status].text} sx={{
                                                        backgroundColor: orderDeliveryStatusConfig[order.delivery_status].color,
                                                        color: orderDeliveryStatusConfig[order.delivery_status].textColor,
                                                    }} />
                                                </Box>
                                                <ChevronRightIcon sx={{ gridArea: "arrow", alignSelf: "center" }} />
                                            </Box>
                                        </NLink>
                                    </Box>
                                );
                            }) : (
                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                                    <Typography sx={{ color: "grey", py: "50px" }}>購入履歴がありません。</Typography>
                                </Box>
                            )}
                        </Box>
                        <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
                            <Pagination
                                sx={{ display: pageCount > 1 ? null : "none" }} color="primary"
                                count={pageCount} page={curPage}
                                basePath="/mypage/buy-order"
                            />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
