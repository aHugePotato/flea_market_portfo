"use client"
import Box, { BoxProps } from "@mui/material/Box";
import NLink from "@/components/NLink"
import { styled } from "@mui/material/styles";
import theme, { areaHoverGray } from "@/theme";
import { grey } from "@mui/material/colors";
import pathToNameObj from "./pathToNameObj"

const NavPBox = styled(Box)<BoxProps>(({ theme }) => ({
    height: "50px", borderRight: "2px solid", borderColor: "#E8E8E8", backgroundColor: "white",
    "&:hover": { filter: areaHoverGray },
    "&>a": {
        width: "100%", height: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingLeft: "10px", paddingRight: "25px",
    }
}))


export default function ({ currentPage, sx }: { currentPage: string, sx?: object }) {

    return (
        <Box sx={{
            display: "grid", gridTemplateRows: "20px auto 1fr",
            "::before,::after": {
                content: "''", display: "block", borderRight: "2px solid", borderColor: "#E8E8E8",
            },
            ...sx
        }}>
            <Box component="ul" sx={{
                listStyle: "none", p: 0, m: 0, minWidth: "180px",
            }}>
                {Object.entries(pathToNameObj).map(
                    ([k, v]) =>
                        <NavPBox component="li" key={k} sx={currentPage == k ?
                            { borderRightColor: "primary.main", backgroundColor: grey[100] } : null}>
                            <NLink href={`/mypage/${k}`}>{v}</NLink>
                        </NavPBox>
                )}
            </Box>
        </Box>
    )
}