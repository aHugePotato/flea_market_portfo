import Box from "@mui/material/Box";
import { Children } from "react";
import NavPanel from "../NavPanel";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import ItemCard from "@/components/ItemCard";
import Pagination from "@/components/Pagination";
import { item_status } from "@/generated/prisma/enums";
import { getValidUserOrRedirect } from "@/utils/helpers";

export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const thisUser = await getValidUserOrRedirect(await auth())
    const curPage: number = Number(awaitedSearchParams.page || 1)
    const [likeCount, likes] = await Promise.all([
        prisma.item_like.count({ where: { user_id: thisUser.id } }),
        prisma.item_like.findMany({
            skip: (curPage - 1) * 24,
            take: 24,
            orderBy: { createdAt: "desc" },
            select: {
                id: true,
                user_id: true,
                createdAt: true,
                item: {
                    select: {
                        id: true,
                        name: true,
                        item_img: {
                            select: { object_id: true, },
                            orderBy: { order: "asc" },
                            take: 1
                        },
                    }
                },
            },
            where: { user_id: thisUser.id },
        }),
    ])
    const pageCount = Math.ceil(likeCount / 24)

    const likeItems = likes.map(a => a.item)

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, py: { xs: "15px", md: "50px" }, px: { xs: 0, md: "50px" } }}>
            <Box sx={{
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr",
                minWidth: 0, width: "1080px"
            }}>
                <NavPanel currentPage="favorite" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{
                    px: { xs: "10px", md: "25px" },
                    minHeight: "100%", display: "grid", gridTemplateRows: "1fr auto", "--item-size": "200px",
                    maxWidth: { xs: "100%", md: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1) + 25px * 2)" },
                }}>
                    <Box sx={{
                        display: "grid", height: "fit-content",
                        gridTemplateColumns: { xs: "repeat(2,1fr)", md: "repeat(auto-fill,var(--item-size))" },
                        gap: "10px", justifyContent: "flex-start",
                    }}>
                        <Typography component="h1" variant="h6"
                            sx={{ mt: 0, mb: "0.5em", gridArea: "1 / 1 / 2 / -1" }}>
                            いいね
                        </Typography>
                        {likeItems.length ?
                            likeItems.map((a) => {
                                let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
                                return (<ItemCard title={a.name} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                                    imageSizes="(min-width: 600px) 150px, 50vw"
                                    sx={{ width: { xs: "100%", md: "var(--item-size)" } }} key={a.id} />)
                            })
                            :
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                                <Typography sx={{ color: "grey", pt: "100px", pb: "50px" }}>商品がありません。</Typography>
                            </Box>
                        }
                    </Box>
                    <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
                        <Pagination sx={{ display: likes.length ? null : "none" }}
                            color="primary" count={pageCount} page={curPage} basePath={"/mypage/favorite"} />
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}