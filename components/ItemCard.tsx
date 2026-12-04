import Box from "@mui/material/Box"
import Image from "next/image"
import NLink from "./NLink"
import Typography from "@mui/material/Typography"

export default function ({ title, imgUrl, linkUrlPath, sx, imageSizes }: {
    title: string,
    imgUrl: string,
    linkUrlPath: string
    sx?: object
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
                marginLeft: "0.5em", marginRight: "0.5em", minHeight: "1.5lh", maxHeight: "2lh",
                display: "-webkit-box", WebkitBoxOrient: "vertical", WebkitLineClamp: "2", overflow: "hidden",
                overflowWrap: "break-word", textOverflow: "ellipsis"
            }}>{title}</Typography>
        </Box>
    )
}