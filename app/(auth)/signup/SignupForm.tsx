"use client"

import { useActionState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ErrorMsgPaper, FormTextField } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink";
import action from "./action";

export default function SignupForm() {
    const [result, formAction, pending] = useActionState(action, null)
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
                {errorMessage && <ErrorMsgPaper sx={{ mt: "30px" }}>
                    {errorMessage}
                </ErrorMsgPaper>}
                <form style={{ marginTop: errorMessage ? "20px" : "50px" }} action={formAction}>
                    <Box sx={{ textAlign: "left", "&>*:not(:first-child)": { mt: "20px" } }}>
                        <Box>
                            <Typography component="label" htmlFor="signup-email">メール</Typography>
                            <FormTextField
                                id="signup-email"
                                name="email"
                                type="email"
                                variant="standard"
                                required
                                autoComplete="email"
                                slotProps={{ htmlInput: { maxLength: 512 } }}
                                sx={{ mt: "10px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-name">ユーザー名</Typography>
                            <FormTextField
                                id="signup-name"
                                name="name"
                                variant="standard"
                                required
                                autoComplete="username"
                                slotProps={{ htmlInput: { minLength: 1, maxLength: 64 } }}
                                sx={{ mt: "10px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-password">パスワード</Typography>
                            <FormTextField
                                id="signup-password"
                                name="password"
                                type="password"
                                variant="standard"
                                required
                                autoComplete="new-password"
                                slotProps={{ htmlInput: { minLength: 8, maxLength: 512 } }}
                                sx={{ mt: "10px" }}
                            />
                        </Box>
                        <Box>
                            <Typography component="label" htmlFor="signup-confirm-password">パスワード（確認）</Typography>
                            <FormTextField
                                id="signup-confirm-password"
                                name="confirmPassword"
                                type="password"
                                variant="standard"
                                required
                                autoComplete="new-password"
                                slotProps={{ htmlInput: { minLength: 8, maxLength: 512 } }}
                                sx={{ mt: "10px" }}
                            />
                        </Box>
                    </Box>
                    <Box sx={{ mt: "30px" }}>
                        <Button fullWidth type="submit" variant="contained" disableElevation disabled={pending}>
                            {pending ? "登録中..." : "登録する"}
                        </Button>
                    </Box>
                    <Box sx={{ mt: "30px", color: "linkBlue.main", display: "flex", justifyContent: "center" }}>
                        <NLink href="/login">ログインはこちら</NLink>
                    </Box>
                </form>
            </Box>
        </Box>
    )
}
