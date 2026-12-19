"use client"

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { useRouter } from "next/navigation"
import { ConfirmButton, ConfirmCancelButton } from "@/components/CustomMuiComponents"
import canGoBackTo from "@/lib/canGoBackTo"

type ConfirmScreenProps = {
    name: string
    id: string
    deleteAction: (formData: FormData) => void | Promise<void>
    cancelUrl: string
}

export default function ConfirmScreen({
    name,
    id,
    deleteAction,
    cancelUrl
}: ConfirmScreenProps) {
    const router = useRouter()

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: "25px" }}>
            <Box sx={{
                "&>*": { mx: "auto" },
                "&>a": { color: "linkBlue.main", textDecoration: "underline" },
            }}>
                <WarningAmberRoundedIcon sx={{ display: "block", color: "warning.main", fontSize: "4em" }} />
                <Typography component="h1" variant="h6" sx={{
                    mt: "30px", textAlign: "center",
                    "&::before": { content: "''", width: "0.5em", display: "inline-block" },
                }}>
                    {`${name}を削除しますか。`}
                </Typography>
                <Box component="form" action={deleteAction}>
                    <input type="hidden" name="id" value={id} />
                    <ConfirmButton
                        type="submit"
                        variant="contained"
                        disableElevation
                        sx={{ minWidth: "150px", mt: "40px", mx: "auto" }}
                    >
                        削除する
                    </ConfirmButton>
                </Box>
                <ConfirmCancelButton
                    variant="outlined"
                    disableElevation
                    sx={{ minWidth: "150px", mt: "10px", mx: "auto" }}
                    onClick={() => {
                        if (canGoBackTo(cancelUrl)) router.back()
                        else router.push(cancelUrl)
                    }}
                >
                    キャンセル
                </ConfirmCancelButton>
            </Box>
        </Box>
    )
}
