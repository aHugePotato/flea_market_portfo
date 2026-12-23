import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";

export default function SimpleLoading(sx: object) {
    return (
        <Box sx={{ width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center", ...sx }}>
            <Box sx={{textAlign:"center"}}>
                <CircularProgress sx={{color:"black"}}/>
                <p style={{ color: "gray" }}> ロード中 . . .</p>
            </Box>
        </Box>
    )
}