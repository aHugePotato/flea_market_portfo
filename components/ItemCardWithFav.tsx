import Box from "@mui/material/Box"
import Image from "next/image"
import NLink from "./NLink"
import Typography from "@mui/material/Typography"
import IconButton from "@mui/material/IconButton"
import StarBorderRoundedIcon from '@mui/icons-material/StarBorderRounded';
import StarRoundedIcon from '@mui/icons-material/StarRounded';
import itemLikeAction from "@/lib/itemLikeAction"

export default function ({ title, imgUrl, itemId, userLikeId, linkUrlPath, sx, imageSizes }: {
    title: string,
    imgUrl: string,
    itemId: string,
    userLikeId?: string | null,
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
                <Box component="form" action={itemLikeAction} sx={{ position: "absolute", top: 0, right: 0, p: "3px" }}>
                    <IconButton type="submit" size="small" sx={{ color: "gold", }} aria-label="いいねする">
                        {userLikeId ?
                            <StarRoundedIcon sx={{ filter: "drop-shadow(0 0 1px rgb(0 0 0 / 0.5))" }} /> :
                            <StarBorderRoundedIcon sx={{ filter: "drop-shadow(0 0 1px rgb(0 0 0 / 0.5))" }} />}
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
            <Typography sx={{
                pl: "0.5em", pr: "0.5em",minHeight:"1.5lh",maxHeight:"2lh",
                display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: "2", overflow: "hidden",
                overflowWrap: "break-word", textOverflow: "ellipsis"
            }}>{title}</Typography>
        </Box>
    )
}