"use client"

import { useActionState, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ErrorMsgPaper, FormTextField } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink";
import action from "./action";

export default function SignupForm() {
    const [result, formAction, pending] = useActionState(action, null)
    const [email, setEmail] = useState("")
    const [name, setName] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const confirmPasswordError = confirmPassword.length > 0 && password !== confirmPassword
    const errorMessage = typeof result === "string" ? result : null

    useEffect(() => {
        if (result === true)
            window.location.assign(new URL("/mypage", window.location.origin).href)
    }, [result])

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
                <Typography variant="h5" component="h1" sx={{
                    fontWeight: "500"
                }}>会員登録</Typography>
                {errorMessage && <ErrorMsgPaper sx={{ mt: "40px" }}>
                    {errorMessage}
                </ErrorMsgPaper>}
                <form
                    style={{ marginTop: errorMessage ? "20px" : "50px" }}
                    action={formAction}
                    onSubmit={(event) => { if (confirmPasswordError) event.preventDefault() }}
                >
                    <Box sx={{ textAlign: "left", "&>*:not(:first-child)": { mt: "30px" } }}>
                        <Box>
                            <Typography component="label" htmlFor="signup-email">メール</Typography>
                            <FormTextField
                                id="signup-email" name="email" type="email"
                                variant="standard"
                                required placeholder="email@abcd.com"
                                autoComplete="email"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                slotProps={{ htmlInput: { maxLength: 512 } }}
                                sx={{ mt: "15px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-name">ユーザー名</Typography>
                            <FormTextField
                                id="signup-name" name="name"
                                variant="standard"
                                required placeholder="あなたのユーザー名"
                                autoComplete="username"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                slotProps={{ htmlInput: { minLength: 1, maxLength: 64 } }}
                                sx={{ mt: "5px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-password">パスワード</Typography>
                            <FormTextField
                                id="signup-password" name="password" type="password"
                                variant="standard"
                                required placeholder="6文字以上"
                                autoComplete="new-password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                slotProps={{ htmlInput: { minLength: 6, maxLength: 512 } }}
                                sx={{ mt: "5px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-confirm-password">パスワード（確認）</Typography>
                            <FormTextField
                                id="signup-confirm-password" type="password"
                                variant="standard"
                                required placeholder="もう一度入力"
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
                        <Button fullWidth type="submit" variant="contained" disableElevation disabled={pending}>
                            {pending ? "登録中..." : "登録する"}
                        </Button>
                    </Box>
                    <Box sx={{ mt: "40px", color: "linkBlue.main", display: "flex", justifyContent: "center" }}>
                        <NLink href="/login">ログインはこちら</NLink>
                    </Box>
                </form>
            </Box>
        </Box>
    )
}
