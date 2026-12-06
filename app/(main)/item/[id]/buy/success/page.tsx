import SuccessScreen from "@/components/SuccessScreen"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import Button from "@mui/material/Button";
import NLink from "@/components/NLink"
import { alpha } from "@mui/material/styles"
export const instant = false

export default function () {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: "25px" }}>
            <Box sx={
                {
                    "&>*": { mx: "auto" },
                }
            }>
                <CheckCircleRoundedIcon sx={{ display: "block", color: "success.light", fontSize: "4em" }} />
                <Typography component="h1" variant="h6" sx={{
                    mt: "30px", textAlign: "center",
                    "&::before": { content: "''", width: "0.5em", display: "inline-block" }
                }}>
                    購入が完了しました。
                </Typography>
                <NLink href="/mypage/buy-order">
                    <Button variant="contained" disableElevation
                        sx={{ height: "2.5em", minWidth: "150px", mt: "40px", display: "flex", mx: "auto" }}>
                        注文を見る
                    </Button>
                </NLink>
                <NLink href="/">
                    <Button
                        variant="outlined"
                        disableElevation
                        sx={{
                            height: "2.5em", minWidth: "150px", mt: "10px", display: "flex", mx: "auto",
                            color: "black", border: "1px solid", borderRadius: "4px", borderColor: "gray",
                            "&:hover": { backgroundColor: alpha("#000000", 0.04) },
                        }}>
                        買い物を続ける
                    </Button>
                </NLink>
            </Box>
        </Box >
    )
}