import Box from "@mui/material/Box";
import NavPanel from "../NavPanel";
import { connection } from "next/server";
import { auth } from "@/auth";
import Typography from "@mui/material/Typography";
import prisma from "@/lib/prisma";
import NLink from "@/components/NLink"
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Pagination from "@/components/Pagination";
import Image from "next/image";
import Button from "@mui/material/Button";
import { DangerRedCardButton, GrayCardButton, PrimaryCardButton, StatusChip } from "@/components/CustomMuiComponents";
import Form from "next/form"
import Chip from "@mui/material/Chip";
import itemStatusConfig from "@/lib/type-config/itemStatusConfig";
import { dateToDateString, getValidUserOrRedirect } from "@/utils/helpers";
import BackLink from "@/components/BackLink";
import { item_status, order_status } from "@/generated/prisma/enums";
import { grey } from "@mui/material/colors";

export const instant = false
export default async function PublishedPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const sessionUser = await getValidUserOrRedirect(await auth())
    const curPage: number = Number(awaitedSearchParams.page || 1)
    const [itemCount, items] = await Promise.all([
        prisma.item.count({ where: { user_id: sessionUser.id } }),
        prisma.item.findMany({
            where: { user_id: sessionUser.id },
            skip: (curPage - 1) * 10, take: 10,
            orderBy: { createdAt: "desc" },
            include: {
                item_img: { take: 1, orderBy: { order: "asc" } },
                order: {//完成してない注文
                    where: { status: { in: [order_status.pending, order_status.paid] } },
                    select: { id: true },
                },
            },
        }),
    ])
    const pageCount = Math.ceil(itemCount / 10)

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="published" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" }, }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "20px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            出品
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box component="ul" sx={{
                            listStyle: "none", p: 0, m: 0,
                            "&>li:not(:first-child)": { mt: "15px" }
                        }}>
                            {items.length ?
                                items.map(
                                    (a) =>
                                        <Box component="li" key={a.id} sx={{
                                            border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px", overflow: "hidden",
                                        }}>
                                            <Box sx={{
                                                borderColor: "borderGray.main",
                                                px: "10px", py: "5px", display: "flex", justifyContent: "space-between",
                                            }}>
                                                <Typography component="h2" sx={{ fontSize: "0.8em", color: grey[700] }}>#{a.id}</Typography>
                                            </Box>
                                            <Box sx={{
                                                display: "grid", gridTemplateAreas: { xs: "'a' 'b'", md: "'a b'" },
                                                gridTemplateColumns: { md: "1fr auto" }, columnGap: "20px",
                                                px: "12px", py: "8px",
                                            }}>
                                                <Box sx={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "10px", pb: "10px" }}>
                                                    <Box sx={{ position: "relative", borderRadius: "4px", overflow: "hidden", width: "100px", height: "100px" }}>
                                                        <Image
                                                            src={a.item_img.length ? process.env.R2_URL + a.item_img[0].object_id : "/img/no_image.jpg"}
                                                            alt="アイテム写真" fill loading="eager" style={{ objectFit: 'cover' }}
                                                            sizes="100px">
                                                        </Image>
                                                    </Box>
                                                    <Box sx={{}}>
                                                        <Typography>{a.name}</Typography>
                                                        <StatusChip label={itemStatusConfig[a.status].text}
                                                            sx={{
                                                                backgroundColor: itemStatusConfig[a.status].color,
                                                                color: itemStatusConfig[a.status].textColor, mt: "4px",
                                                            }} />
                                                        <Box sx={{ mt: "6px", display: "flex", columnGap: "18px", flexWrap: "wrap" }}>
                                                            <Typography sx={{ color: "grey", }}>値段:&nbsp;
                                                                <Typography component="span" sx={{ color: "priceRed.main", fontWeight: "600" }}>￥{a.price}</Typography>
                                                            </Typography>
                                                            <Typography sx={{ color: "grey", }}>
                                                                送料:&nbsp;
                                                                <Typography component="span" sx={{ color: "black" }}>
                                                                    {a.shipping_fee ? `￥${a.shipping_fee}` : "無料"}
                                                                </Typography>
                                                            </Typography>
                                                            <Typography sx={{ color: "grey", }}>出品日:&nbsp;
                                                                <Typography component="span" sx={{ color: "black" }}>{dateToDateString(a.createdAt!)}</Typography>
                                                            </Typography>
                                                        </Box>
                                                    </Box>
                                                </Box>
                                                <Box sx={{
                                                    display: { xs: "flex", md: "block" }, columnGap: "5px", rowGap: "8px",
                                                    justifyContent: "flex-end", flexWrap: "wrap",
                                                    mt: { xs: "8px", md: 0 }, py: { md: "4px" },
                                                    "&>*:not(:first-child)": { mt: { md: "5px" }, },
                                                    "& .MuiButtonBase-root": {
                                                        display: "flex", minWidth: "75px", width: { md: "100%" }, height: { md: "2em" },
                                                        fontWeight: "normal"
                                                    }
                                                }}>
                                                    {(a.status === item_status.listed || a.status === item_status.unlisted) &&
                                                        <PrimaryCardButton LinkComponent={NLink} href={`/mypage/published/${a.id}/list/${a.status === item_status.unlisted ? "list" : "unlist"}`}>
                                                            {a.status === item_status.listed ? "出品停止" : "出品開始"}
                                                        </PrimaryCardButton>
                                                    }
                                                    <GrayCardButton LinkComponent={NLink} href={`/item/${a.id}`}>
                                                        商品ページ
                                                    </GrayCardButton>
                                                    {!a.order.length && <Form action={`/mypage/published/${a.id}/delete`}>
                                                        <GrayCardButton type="submit">削除</GrayCardButton>
                                                    </Form>}
                                                </Box>
                                            </Box>
                                        </Box>
                                ) :
                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", }}>
                                    <Typography sx={{ color: "grey", pt: "50px", }}>出品がありません。</Typography>
                                </Box>}
                        </Box>
                        <Box sx={{ pt: "30px", pb: "10px", display: pageCount > 1 ? "flex" : "none", justifyContent: "center" }}>
                            <Pagination sx={{}}
                                color="primary" count={pageCount} page={curPage} basePath={"/mypage/published"} />
                        </Box>
                        <Box sx={{ pt: "0px", pb: "75px" }}>
                            <Button variant="contained" disableElevation LinkComponent={NLink} href="/mypage/published/add"
                                sx={{
                                    mt: itemCount ? "40px" : "30px", height: "2.5em",
                                    width: "fit-content", minWidth: "150px", mx: "auto", display: "flex"
                                }}>
                                出品する
                            </Button>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}
