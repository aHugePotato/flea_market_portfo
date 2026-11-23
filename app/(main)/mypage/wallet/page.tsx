import Box from "@mui/material/Box";
import type { Metadata } from "next";
import { Children } from "react";
import NavPanel from "../NavPanel";

export default function () {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, p: "50px" }}>
            <Box sx={{
                width: "100%",maxWidth: "1050px",
                display: "grid", gridTemplateColumns: { sx: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="wallet"/>
            </Box>
        </Box>
    )
}