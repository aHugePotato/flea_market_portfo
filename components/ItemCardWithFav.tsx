import Box from "@mui/material/Box"
import Image from "next/image"
import NLink from "./NLink"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import itemLikeAction from "@/lib/itemLikeAction"

export default function ({ title, imgUrl, itemId, userLikeId, linkUrlPath, sx, imageSizes }: {
    title: string,
    imgUrl: string,
    itemId: string,
    userLikeId: string,
    linkUrlPath: string,
    sx?: object,
    imageSizes: string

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
                <Box component="form" action={itemLikeAction} sx={{ position: "absolute", top: 0, right: 0 }}>
                    <IconButton type="submit" sx={{ size: "small", color: "gold" }} >
                        {userLikeId ? <StarIcon /> : <StarBorderIcon />}
                    </IconButton>
                    <input type="hidden" name="item_id" value={itemId ?? ""} />
                    <input type="hidden" name="item_like_id" value={userLikeId ?? ""} />
                </Box>
            </Box>
            <Box sx={{
                width: "100%", aspectRatio: "1 / 1", position: "relative",
                border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px", overflow: "hidden"
            }} >
                <Image
                    src={imgUrl} alt="アイテム写真" fill loading="eager"
                    style={{ objectFit: 'cover' }}
                    sizes={imageSizes}></Image>
            </Box>
            <Typography style={{ marginLeft: "0.5em", marginRight: "0.5em", }}>{title}</Typography>
        </Box>
    )
}