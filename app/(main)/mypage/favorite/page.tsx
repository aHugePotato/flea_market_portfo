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
import BackLink from "@/components/BackLink";

export const instant = false

export default async function FavoritePage({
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
                        price: true,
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
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr",
                minWidth: 0, width: "1080px"
            }}>
                <NavPanel currentPage="favorite" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" } }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "20px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            いいね
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box sx={{
                            minHeight: "100%", display: "grid", gridTemplateRows: "1fr auto", "--item-size": "180px",
                        }}>
                            <Box sx={{
                                display: "grid", height: "fit-content",
                                gridTemplateColumns: { xs: "repeat(2,1fr)", sm: "repeat(3,1fr)", md: "repeat(auto-fill,minmax(var(--item-size),1fr))" },
                                gap: "10px", justifyContent: "flex-start",
                            }}>
                                {likeItems.length ?
                                    likeItems.map((a) => {
                                        let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
                                        return (<ItemCard title={a.name} price={a.price} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                                            imageSizes="(min-width: 600px) 150px, 50vw"
                                            sx={{ width: "100%", }} key={a.id} />)
                                    })
                                    :
                                    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "1/1/2/-1" }}>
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
            </Box>
        </Box>
    )
}