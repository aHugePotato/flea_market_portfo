"use client"
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useRouter } from "next/navigation";
import { ConfirmButton } from "@/components/CustomMuiComponents";
import canGoBackTo from "@/lib/canGoBackTo";

export const instant = false
/**backStep = -1: router.back使わず */
export default function SuccessScreen({ msg, buttonMsg, backUrl, backStep }: { msg: string, buttonMsg?: string, backUrl: string, backStep?: number }) {
    const router = useRouter()

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: "25px" }}>
            <Box sx={
                {
                    "&>*": { mx: "auto" },
                    "&>a": { color: "linkBlue.main", textDecoration: "underline" }
                }
            }>

                <CheckCircleRoundedIcon sx={{ display: "block", color: "success.light", fontSize: "4em" }} />
                <Typography component="h1" variant="h6" sx={{
                    mt: "30px", textAlign: "center",
                    "&::before": { content: "''", width: "0.5em", display: "inline-block" }
                }}>
                    {msg}
                </Typography>
                <ConfirmButton variant="contained" disableElevation
                    sx={{ minWidth: "150px", mt: "30px", mx: "auto" }}
                    onClick={() => {
                        const steps = backStep ?? 2;
                        if (backStep !== -1 && canGoBackTo(backUrl, steps)) {
                            window.history.go(-steps);
                        } else {
                            router.push(backUrl);
                        }
                    }}>
                    {buttonMsg ?? "戻る"}
                </ConfirmButton>
            </Box>
        </Box >
    )
}