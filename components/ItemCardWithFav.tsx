import Box from "@mui/material/Box"
import Image from "next/image"
import NLink from "./NLink"
import IconButton from "@mui/material/IconButton"
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import itemLikeAction from "@/lib/itemLikeAction"
import { LineClampTypography } from "@/components/CustomMuiComponents"

export default function ItemCardWithFav({ title, imgUrl, itemId, userLikeId, linkUrlPath, sx, imageSizes, price }: {
    title: string,
    imgUrl: string,
    itemId: string,
    userLikeId?: string | null,
    linkUrlPath: string,
    sx?: object,
    imageSizes: string
    price: number
}) {
    return (
        <Box
            sx={{ position: "relative", ...sx }}
        >
            <Box sx={{
                position: "absolute", width: "100%", height: "100%", zIndex: 1,
                borderRadius: "8px", "&:hover": { backgroundColor: "rgb(0 0 0 / 0.05)" }
            }}>
                <NLink href={linkUrlPath} aria-label={title}
                    style={{ display: "block", width: "100%", height: "100%" }} />
                <Box component="form" action={itemLikeAction} sx={{ position: "absolute", top: 0, right: 0, p: "3px" }}>
                    <IconButton type="submit" size="small" sx={{ color: "gold", }} aria-label="いいねする">
                        {userLikeId ?
                            <StarRoundedIcon sx={{ filter: "drop-shadow(0 0 2px rgb(0 0 0 / 0.3))" }} /> :
                            <StarBorderRoundedIcon sx={{ filter: "drop-shadow(0 0 2px rgb(0 0 0 / 0.3))" }} />}
                    </IconButton>
                    <input type="hidden" name="item_id" value={itemId ?? ""} />
                    <input type="hidden" name="item_like_id" value={userLikeId ?? ""} />
                </Box>
            </Box>
            <Box sx={{
                width: "100%", aspectRatio: "1 / 1", position: "relative",
                border: "1px solid", borderColor: "borderGray.light", borderRadius: "8px", overflow: "hidden"
            }} >
                <Image
                    src={imgUrl} alt="アイテム写真" fill loading="eager"
                    style={{ objectFit: 'cover' }}
                    sizes={imageSizes}></Image>
                <Box sx={{
                    position: "absolute", bottom: "5px", left: "5px", px: "0.5em", py: "0.1em",
                    color: "white", fontWeight: "bold",
                    backgroundColor: "rgb(0 0 0 / 0.4)", borderRadius: "10em"
                }}>
                    ￥{price}
                </Box>
            </Box>
            <LineClampTypography sx={{
                pl: "0.5em", pr: "0.5em", minHeight: "1.25lh", maxHeight: "2lh"
            }}>{title}</LineClampTypography>
        </Box>
    )
}
