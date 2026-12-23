"use client"
import Box, { BoxProps } from "@mui/material/Box";
import NLink from "@/components/NLink"
import { styled } from "@mui/material/styles";
import theme, { areaHoverGray } from "@/theme";
import { grey } from "@mui/material/colors";
import pathToNameObj from "./pathToNameObj"

const NavPBox = styled(Box)<BoxProps>(({ theme }) => ({
    height: "46px", backgroundColor: "white", borderRadius: "8px", marginTop: "4px",
    "&:hover": { filter: areaHoverGray },
    "&>a": {
        width: "100%", height: "100%",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingLeft: "10px", paddingRight: "25px",
    }
}))


export default function NavPanel({ currentPage, sx }: { currentPage: string, sx?: object }) {

    return (
        <Box sx={{
            ...sx
        }}>
            <Box component="ul" sx={{
                listStyle: "none", p: 0, m: 0, minWidth: "180px",
            }}>
                {Object.entries(pathToNameObj).map(
                    ([k, v]) =>
                        <NavPBox component="li" key={k} sx={currentPage == k ?
                            { backgroundColor: grey[100] } : null}>
                            <NLink href={`/mypage/${k}`}>{v}</NLink>
                        </NavPBox>
                )}
            </Box>
        </Box>
    )
}