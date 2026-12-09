import Box from "@mui/material/Box";
import { Children } from "react";
import FilterPanel from "./FilterPanel";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import ItemCard from "@/components/ItemCard";
import Pagination from "@/components/Pagination";
import redirectToLogin from "@/lib/redirectToLogin";
import { item_status } from "@/generated/prisma/enums";
import ItemCardWithFav from "@/components/ItemCardWithFav";

export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const session = await auth()
    const thisUser = session?.user ?? null
    if (!thisUser)
        await redirectToLogin()
    const curPage: number = Number(awaitedSearchParams.page || 1)
    const likeCount = await prisma.item_like.count({ where: { user_id: thisUser!.id } })
    const pageCount = Math.ceil(likeCount / 24)



    let query: {
        skip: number,
        take: number,
        orderBy: { createdAt: "desc" | "asc" },
        where: { status: item_status },
        select: {
            id: boolean,
            name: boolean,
            item_img: {
                orderBy: { order: "desc" | "asc" },
                take: number
            },
            item_like?: { where: { user_id: string }, take: number }
        }
    }
    query = {
        skip: (curPage - 1) * 24,
        take: 24,
        orderBy: { createdAt: "desc" },
        where: { status: item_status.listed },
        select: {
            id: true,
            name: true,
            item_img: {
                orderBy: { order: "asc" },
                take: 1
            },
        }
    }
    if (thisUser)
        query.select.item_like = { where: { user_id: thisUser!.id! }, take: 1 }
    let items = await prisma.item.findMany(query)

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, py: "50px", px: { xs: "10px", md: "15px" } }}>
            <Box sx={{
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr",
                minWidth: 0, width: "1080px"
            }}>
                <FilterPanel />
                <Box sx={{
                    pl: { md: "25px" },
                    minHeight: "100%", display: "grid", gridTemplateRows: "1fr auto", "--item-size": "200px",
                    maxWidth: { xs: "100%", md: "calc( (var(--item-size) + 2px) * 4 + 10px * (4 - 1) + 25px * 2)" },
                }}>
                    <Box sx={{
                        display: "grid", height: "fit-content",
                        gridTemplateColumns: !items.length ? null : { xs: "repeat(2,1fr)", md: "repeat(auto-fill,var(--item-size))" },
                        gap: "10px",
                    }}>
                        <Typography component="h1" variant="h6"
                            sx={{ mt: 0, mb: "0.5em", gridArea: "1 / 1 / 2 / -1" }}>
                            検索結果
                        </Typography>
                        {items.length ?
                            items.map((a) => {
                                let imgUrl = a.item_img.length ? process.env.R2_URL! + a.item_img[0].object_id : "/img/no_image.jpg"
                                return (<ItemCardWithFav title={a.name} imgUrl={imgUrl} linkUrlPath={`/item/${a.id}`}
                                    imageSizes="(min-width: 600px) 225px, 50vw"
                                    itemId={a.id} userLikeId={a.item_like?.length ? a.item_like[0].id : ""}
                                    sx={{ width: { xs: "100%", md: "var(--item-size)" } }} key={a.id} />)
                            })
                            :
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                                <Typography sx={{ color: "grey", py: "100px" }}>商品がありません。</Typography>
                            </Box>
                        }
                    </Box>
                    <Box sx={{ pt: "30px", display: "flex", justifyContent: "center" }}>
                        <Pagination sx={{ display: items.length ? null : "none" }}
                            color="primary" count={pageCount} page={curPage} basePath={"/mypage/favorite"} />
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}