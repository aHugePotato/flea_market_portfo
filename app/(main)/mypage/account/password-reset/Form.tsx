"use client"

import { useActionState, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ConfirmButton, ConfirmCancelButton, ErrorMsgPaper, FormTextField, NothingButtonBase } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink";
import passwordResetAction from "./action";
import { useRouter } from "next/navigation";
import canGoBackTo from "@/lib/canGoBackTo";

export default function PasswordResetForm() {
    const [result, formAction, pending] = useActionState(passwordResetAction, null);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const confirmPasswordError = confirmPassword.length > 0 && newPassword !== confirmPassword;
    const router = useRouter()
    return (
        <Box sx={{
            minHeight: "100vh",
            py: "50px",
            px: { xs: 0, md: "50px" },
            display: "flex", justifyContent: "center", alignItems: "center",
        }}>
            <Box sx={{
                p: "50px", px: { xs: "25px", md: "50px" }, width: { xs: "min(100%, 400px)", md: "450px" }, minHeight: "600px",
                textAlign: "center"
            }}>
                <Typography variant="h5" component="h1" sx={{ fontWeight: "500" }}>
                    パスワード再設定
                </Typography>
                {result && <ErrorMsgPaper sx={{ mt: "40px" }}>{result}</ErrorMsgPaper>}
                <Box
                    component="form"
                    action={formAction}
                    onSubmit={(event) => {
                        if (confirmPasswordError) event.preventDefault();
                    }}
                    sx={{ mt: result ? "20px" : "50px" }}
                >
                    <Box sx={{ textAlign: "left", "&>*:not(:first-child)": { mt: "30px" } }}>
                        <Box>
                            <Typography component="label" htmlFor="password-reset-current">
                                現在のパスワード
                            </Typography>
                            <FormTextField
                                id="password-reset-current"
                                name="currentPassword"
                                type="password"
                                variant="standard"
                                required placeholder="今使われているパスワード"
                                autoComplete="current-password"
                                slotProps={{ htmlInput: { maxLength: 512 } }}
                                sx={{ mt: "5px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="password-reset-new">
                                新しいパスワード
                            </Typography>
                            <FormTextField
                                id="password-reset-new"
                                name="newPassword"
                                type="password"
                                variant="standard"
                                required
                                placeholder="6文字以上"
                                autoComplete="new-password"
                                value={newPassword}
                                onChange={(event) => setNewPassword(event.target.value)}
                                slotProps={{ htmlInput: { minLength: 6, maxLength: 512 } }}
                                sx={{ mt: "5px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="password-reset-confirm">
                                新しいパスワード（確認）
                            </Typography>
                            <FormTextField
                                id="password-reset-confirm"
                                name="confirmPassword"
                                type="password"
                                variant="standard"
                                required
                                placeholder="もう一度入力"
                                autoComplete="new-password"
                                value={confirmPassword}
                                onChange={(event) => setConfirmPassword(event.target.value)}
                                error={confirmPasswordError}
                                helperText={confirmPasswordError ? "パスワードが一致しません。" : undefined}
                                slotProps={{ htmlInput: { minLength: 6, maxLength: 512 } }}
                                sx={{ mt: "5px" }}
                            />
                        </Box>
                    </Box>
                    <Box sx={{ mt: "40px" }}>
                        <ConfirmButton
                            type="submit" variant="contained" disableElevation
                            sx={{ width: "100%", mx: "auto" }}
                        >
                            {pending ? "変更中..." : "変更する"}
                        </ConfirmButton>
                        <NothingButtonBase
                            sx={{ minWidth: "150px", textAlign: "center", mt: "30px", mx: "auto", color: "linkBlue.main" }}
                            onClick={() => {
                                if (canGoBackTo("/mypage/account")) router.back()
                                else router.push("/mypage/account")
                            }}
                        >
                            キャンセル
                        </NothingButtonBase>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
