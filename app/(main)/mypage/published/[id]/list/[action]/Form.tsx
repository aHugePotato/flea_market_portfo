"use client"

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Typography from "@mui/material/Typography"
import { alpha } from "@mui/material/styles"
import { useRouter } from "next/navigation"
import listUnlistAction from "./listUnlistAction"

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
                    <Button
                        type="submit"
                        variant="contained"
                        disableElevation
                        sx={{ height: "2.5em", minWidth: "150px", mt: "40px", display: "flex", mx: "auto" }}
                    >
                        {action == "list" ? "出品開始する" : "出品停止する"}
                    </Button>
                </Box>
                <Button
                    variant="outlined"
                    disableElevation
                    sx={{
                        height: "2.5em", minWidth: "150px", mt: "10px", display: "flex", mx: "auto",
                        color: "black", border: "1px solid", borderRadius: "4px", borderColor: "gray",
                        "&:hover": { backgroundColor: alpha("#000000", 0.04) },
                    }}
                    onClick={() => {
                        if (window.history.length > 1) {
                            window.history.go(-1)
                        } else {
                            router.push("/mypage/published")
                        }
                    }}
                >
                    キャンセル
                </Button>
            </Box>
        </Box>
    )
}
