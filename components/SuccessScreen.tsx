"use client"
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import NLink from "@/components/NLink"
import DoneIcon from '@mui/icons-material/Done';
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";

export const instant = false
export default function ({ msg, buttonMsg, backUrl, backStep }: { msg: string, buttonMsg?: string, backUrl: string, backStep?: number }) {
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
                <Button variant="contained" disableElevation
                    sx={{ height: "2.5em", minWidth: "150px", mt: "40px", display: "flex", mx: "auto" }}
                    onClick={e => { window.history.length > (backStep ?? 2) ? window.history.go(-(backStep ?? 2)) : router.push(backUrl) }}>
                    {buttonMsg ?? "戻る"}
                </Button>
            </Box>
        </Box >
    )
}