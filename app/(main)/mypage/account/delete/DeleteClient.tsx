"use client"

import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { deleteAccountAction } from "./action";
import { ConfirmButton, ConfirmCancelButton } from "@/components/CustomMuiComponents";

async function deleteAccountAndSignOut(): Promise<void> {
    await deleteAccountAction();
    try {
        await signOut({ redirect: false });
    } finally {
        window.location.replace("/");
    }
}

export default function DeleteClient() {
    const router = useRouter();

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
                    アカウントを削除しますか。
                </Typography>
                <Box component="form" action={deleteAccountAndSignOut}>
                    <ConfirmButton
                        type="submit"
                        variant="contained"
                        color="error"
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
                        if (window.history.length > 1) {
                            window.history.go(-1);
                        } else {
                            router.push("/mypage/account");
                        }
                    }}
                >
                    キャンセル
                </ConfirmCancelButton>
            </Box>
        </Box>
    );
}
