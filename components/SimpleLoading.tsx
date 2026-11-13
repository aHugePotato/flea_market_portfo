import Box from "@mui/material/Box";

export default function (sx: object) {
    return (
        <Box sx={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", ...sx }}>
            <p> Loading...</p>
        </Box>
    )
}