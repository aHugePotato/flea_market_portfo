"use client"

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import { useRouter } from "next/navigation"
import listUnlistAction from "./listUnlistAction"
import { ConfirmButton, ConfirmCancelButton } from "@/components/CustomMuiComponents"

export default function ConfirmScreen({
    item_id,
    action
}: { item_id: string, action: string }) {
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
                    {`${action == "list" ? "出品開始" : "出品停止"}しますか。`}
                </Typography>
                <Box component="form" action={listUnlistAction}>
                    <input type="hidden" name="item_id" value={item_id} />
                    <input type="hidden" name="action" value={action} />
                    <ConfirmButton
                        type="submit"
                        variant="contained"
                        disableElevation
                        sx={{ minWidth: "150px", mt: "40px", mx: "auto" }}
                    >
                        {action == "list" ? "出品開始する" : "出品停止する"}
                    </ConfirmButton>
                </Box>
                <ConfirmCancelButton
                    variant="outlined"
                    disableElevation
                    sx={{ minWidth: "150px", mt: "10px", mx: "auto" }}
                    onClick={() => {
                        if (window.history.length > 1) {
                            window.history.go(-1)
                        } else {
                            router.push("/mypage/published")
                        }
                    }}
                >
                    キャンセル
                </ConfirmCancelButton>
            </Box>
        </Box>
    )
}
