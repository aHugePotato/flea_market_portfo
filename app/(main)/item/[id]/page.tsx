import Box from "@mui/material/Box";
import prisma from "@/lib/prisma";
import * as z from "zod";
import { notFound } from "next/navigation";
import Carousel from "./Carousel";
import Typography from "@mui/material/Typography";
import { grey, red } from '@mui/material/colors'
import Button from "@mui/material/Button";
import { dateToDateString, getValidUser } from "@/utils/helpers";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Image from "next/image";
import Divider from "@mui/material/Divider";
import NLink from "@/components/NLink"
import IconButton from "@mui/material/IconButton";
import { connection } from "next/server";
import { auth } from "@/auth";
import itemLikeAction from "@/lib/itemLikeAction";
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import type { Metadata } from "next";
import { areaHoverGray } from "@/theme";
import { item_status } from "@/generated/prisma/enums";
import { RoundedRating } from "@/components/CustomMuiComponents";

export const instant = false
export const metadata: Metadata = {
    title: "商品",
    description: "商品ページ",
}

export default async function ({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    await connection()
    const thisUser = await getValidUser(await auth())
    const paramsSchema = z.object({ id: z.uuid() })
    const awaitedParams = await params
    if (!paramsSchema.validate(awaitedParams))
        notFound()
    const thisItem = await prisma.item.findUnique({
        where: { id: awaitedParams.id },
        include: {
            item_img: { orderBy: { order: "asc" } },
            user: {
                select: {
                    name: true,
                    id: true,
                    prof_pic_oid: true,
                    review_count: true,
                    review_sum: true,
                }
            },
            category: true,
            item_condition: true,
            _count: {
                select: {
                    item_like: true
                },
            }
        }
    })
    if (!thisItem || (thisItem.status == item_status.unlisted && thisItem.user_id !== thisUser?.id))
        notFound()

    let userLikeId: string | undefined
    if (thisUser?.id) {
        let userLike = await prisma.item_like.findUnique({
            select: { id: true },
            where: {
                item_id_user_id: {
                    item_id: awaitedParams.id,
                    user_id: thisUser.id
                }
            }
        })
        userLikeId = userLike?.id
    }

    let imgPaths = thisItem.item_img.map(a => process.env.R2_URL + a.object_id)
    if (!imgPaths.length)
        imgPaths.push("/img/no_image.jpg")
    let profPicPath = thisItem.user!.prof_pic_oid
    profPicPath = profPicPath ? process.env.R2_URL + profPicPath : "/img/no_profile_pic.jpg"

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            py: "50px", px: { xs: "10px", sm: "50px" }
        }}>
            <Box sx={{
                width: "950px", display: "grid", height: "fit-content",
                gridTemplateAreas: { xs: '"a" "b" "c"', md: '"a b" "c b"', },
                gridTemplateColumns: { xs: null, md: "1fr 400px" },
            }}>
                <Carousel imgUrlPaths={imgPaths}
                    mainImgSizes="(min-width: 600px) 750px, 100vw" sx={{ gridArea: "a" }} />
                <Box sx={{
                    gridArea: "b", position: { xs: null, md: "sticky" }, top: "4em", left: 0, alignSelf: "start",
                    overflow: "auto", pl: { xs: 0, md: "50px" }, pt: { xs: "50px", md: 0 }
                }}>
                    <Typography variant="h5" component="h1" >{thisItem.name}</Typography>
                    <Box sx={{ mt: "10px", pr: "15px", pb: "1em", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ color: grey[800] }}>
                            {dateToDateString(thisItem.createdAt!)}
                        </Typography>
                        <Box sx={{ textAlign: "center", gap: 0 }}>
                            <form action={itemLikeAction}>
                                <IconButton type="submit" size="small" sx={{ p: 0, color: "gold" }} >
                                    {userLikeId ? <StarRoundedIcon fontSize="large" /> : <StarBorderRoundedIcon fontSize="large" />}
                                </IconButton>
                                <input type="hidden" name="item_id" value={thisItem.id ?? ""} />
                                <input type="hidden" name="item_like_id" value={userLikeId ?? ""} />
                            </form>
                            <Box sx={{ fontSize: "0.8em", color: grey[600], lineHeight: "1em", mb: "-1em" }}>
                                {thisItem._count.item_like}
                            </Box>
                        </Box>
                    </Box>
                    <Typography variant="h4" sx={{ mt: "40px", color: "priceRed.main" }}>
                        ￥{thisItem.price}
                        <span style={{ color: "gray", fontSize: "0.45em" }}>&nbsp;税込</span>
                    </Typography>
                    <Typography sx={{ display: "flex", mt: "2px", pl: "0.35em" }}>
                        送料&nbsp;:&nbsp;
                        <Typography component="span">{thisItem.shipping_fee ? `￥${thisItem.shipping_fee}` : "無料"}</Typography>
                    </Typography>
                    <Button disabled={thisUser?.id === thisItem.user_id || thisItem.status !== item_status.listed}
                        variant="contained" disableElevation sx={{ mt: "20px", width: "100%" }}
                        LinkComponent={NLink} href={`/item/${thisItem.id}/buy`}>
                        {thisItem.status === item_status.sold ? "SOLD" : "購入する"}
                    </Button>
                    <NLink href={`/user/${thisItem.user!.id}`}
                        aria-label={`${thisItem.user!.name}のプロフィール`}>
                        <Box sx={{
                            height: "80px", mt: "40px", borderRadius: "8px", border: "1px solid",
                            borderColor: "borderGray.main", p: "8px",
                            backgroundColor: "white", "&:hover": { filter: areaHoverGray },
                            display: "flex", justifyContent: "space-between", alignItems: "center",
                        }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "50px", height: "50px" }}>
                                    <Image
                                        src={profPicPath} alt="プロフィール写真" fill loading="eager"
                                        style={{ objectFit: 'cover' }}
                                        sizes="50px">
                                    </Image>
                                </Box>
                                <Box>
                                    <Typography sx={{ maxWidth: "150px", maxHeight: "1lh", overflow: "hidden", wordBreak: "break-all" }}>
                                        {thisItem.user!.name}
                                    </Typography>
                                    <RoundedRating value={thisItem.user.review_sum / (thisItem.user.review_count || 1)}
                                        readOnly sx={{ mt: "0.1em", fontSize: "1.3em" }} />
                                </Box>
                            </Box>
                            <ChevronRightIcon />
                        </Box>
                    </NLink>
                    <Divider sx={{ mt: "30px" }} />
                    <Typography variant="h6" component="h3" sx={{ mt: "10px" }}>商品の情報</Typography>
                    <Box sx={{ mt: "20px", px: "5px", display: "grid", gridTemplateColumns: "auto auto", columnGap: "35px" }}>
                        <Typography>商品の状態</Typography><Typography sx={{ color: grey[600] }}>
                            {thisItem.item_condition.name}
                        </Typography>
                        <Typography>カテゴリー</Typography><Typography sx={{ color: grey[600] }}>
                            {thisItem.category!.name}
                        </Typography>
                    </Box>
                </Box>
                <Box sx={{ gridArea: "c" }}>
                    <Divider sx={{ mt: "75px" }} />
                    <Typography variant="h6" component="h3" sx={{ mt: "10px" }}>商品の説明</Typography>
                    <Typography sx={{ mt: "10px" }}>{thisItem.description}</Typography>
                </Box>
            </Box>
        </Box>
    )
}

