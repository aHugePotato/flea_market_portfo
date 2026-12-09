import Box from "@mui/material/Box";
import NavPanel from "../NavPanel";
import { connection } from "next/server";
import { auth } from "@/auth";
import Typography from "@mui/material/Typography";
import prisma from "@/lib/prisma";
import NLink from "@/components/NLink"
import redirectToLogin from "@/lib/redirectToLogin";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Pagination from "@/components/Pagination";
import Image from "next/image";
import Button from "@mui/material/Button";
import { OutlinedDangerRedCardButton, OutlinedGrayCardButton, PrimaryCardButton, StatusChip } from "@/components/CustomMuiComponents";
import Form from "next/form"
import Chip from "@mui/material/Chip";
import itemStatusConfig from "@/lib/type-config/itemStatusConfig";
import { dateToDateString } from "@/utils/helpers";
import { item_status, order_status } from "@/generated/prisma/enums";
import { grey } from "@mui/material/colors";

export const instant = false
export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const session = await auth()
    const sessionUser = session?.user ?? null
    if (!sessionUser)
        await redirectToLogin()
    const curPage: number = Number(awaitedSearchParams.page || 1)
    const itemCount = await prisma.item.count({ where: { user_id: sessionUser!.id } })
    const pageCount = Math.ceil(itemCount / 10)

    const items = await prisma.item.findMany({
        where: { user_id: sessionUser!.id! },
        skip: (curPage - 1) * 10, take: 10,
        orderBy: { createdAt: "desc" },
        include: {
            item_img: { take: 1 },
            order: {//完成してない注文
                where: { status: { in: [order_status.pending, order_status.paid] } },
                select: { id: true },
            },
        }
    })

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, p: { xs: "15px", md: "50px" } }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="published" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" }, }}>
                    <Typography component="h1" variant="h6" sx={{ mb: "20px" }}>
                        出品
                    </Typography>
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
                                                        <Typography sx={{ color: "grey", }}>値段:&#32;
                                                            <Typography component="span" sx={{ color: "priceRed.main" }}>￥{a.price}</Typography>
                                                        </Typography>
                                                        <Typography sx={{ color: "grey", }}>出品日:&#32;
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
                                                    minWidth: "75px", width: { md: "100%" }, height: { md: "1.8em" },
                                                    fontWeight: "normal"
                                                }
                                            }}>
                                                {(a.status === item_status.listed || a.status === item_status.unlisted) &&
                                                    <Form action="published/list">
                                                        <input type="hidden" name="item_id" value={a.id} />
                                                        <input type="hidden" name="action" value={a.status === item_status.unlisted ? "list" : "unlist"} />
                                                        <PrimaryCardButton type="submit">{a.status === item_status.listed ? "出品停止" : "出品開始"}</PrimaryCardButton>
                                                    </Form>}
                                                <NLink href={`/item/${a.id}`} style={{ display: "block" }}>
                                                    <OutlinedGrayCardButton type="submit">商品ページ</OutlinedGrayCardButton>
                                                </NLink>
                                                {!a.order.length && <Form action="published/delete">
                                                    <input type="hidden" name="item_id" value={a.id} />
                                                    <OutlinedGrayCardButton type="submit">削除</OutlinedGrayCardButton>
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
                        <NLink href="publish/add">
                            <Button variant="contained" disableElevation
                                sx={{ mt: itemCount ? "40px" : "30px", height: "2.5em", minWidth: "150px", mx: "auto", display: "flex" }}>出品する</Button>
                        </NLink>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}
