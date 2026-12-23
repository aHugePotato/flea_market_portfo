import Box from "@mui/material/Box"
import Image from "next/image"
import NLink from "./NLink"
import Typography from "@mui/material/Typography"
import { LineClampTypography } from "./CustomMuiComponents"

export default function ItemCard({ title, imgUrl, linkUrlPath, sx, imageSizes, price }: {
    title: string,
    imgUrl: string,
    linkUrlPath: string
    sx?: object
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