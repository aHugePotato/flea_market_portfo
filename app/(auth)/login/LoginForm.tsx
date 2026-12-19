"use client"

import { useActionState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormGroup from "@mui/material/FormGroup";
import Typography from "@mui/material/Typography";
import { ErrorMsgPaper, FormTextField } from "@/components/CustomMuiComponents";
import { loginAction } from "./action";
import NLink from "@/components/NLink"

export default function LoginForm({ callbackUrl }: { callbackUrl: string }) {
    const [result, formAction, pending] = useActionState(loginAction, null)
    const errorMessage = typeof result === "string" ? result : null

    useEffect(() => {
        if (result !== true) return

        const destination = new URL(callbackUrl, window.location.origin)
        window.location.assign(
            destination.origin === window.location.origin ? destination.href : "/"
        )
    }, [callbackUrl, result])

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
                }}>ログイン</Typography>
                {errorMessage && <ErrorMsgPaper sx={{ mt: "50px" }}>
                    {errorMessage}
                </ErrorMsgPaper>
                }
                <form style={{ marginTop: errorMessage ? "20px" : "80px" }} action={formAction}>
                    <FormTextField label="メール" variant="filled" name="email" type="email" required />
                    <FormTextField label="パスワード" variant="filled" name="password" type="password" required
                        sx={{ mt: "20px" }} />
                    <Box sx={{ mt: "30px" }}>
                        <Button fullWidth type="submit" variant="contained" disableElevation disabled={pending}>ログイン</Button>
                    </Box>
                    <Box sx={{ mt: "30px", color: "linkBlue.main", display: "flex", justifyContent: "center" }}>
                        <NLink href="/signup">アカウントを作成する</NLink>
                    </Box>
                </form>
            </Box>
        </Box>
    )
}
