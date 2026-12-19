import SuccessScreen from "@/components/SuccessScreen"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import NLink from "@/components/NLink"
import { ConfirmButton, ConfirmCancelButton } from "@/components/CustomMuiComponents"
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
                    <ConfirmButton variant="contained" disableElevation
                        sx={{ minWidth: "150px", mt: "40px", mx: "auto" }}>
                        注文を見る
                    </ConfirmButton>
                </NLink>
                <NLink href="/">
                    <ConfirmCancelButton
                        variant="outlined"
                        disableElevation
                        sx={{ minWidth: "150px", mt: "10px", mx: "auto" }}>
                        買い物を続ける
                    </ConfirmCancelButton>
                </NLink>
            </Box>
        </Box >
    )
}