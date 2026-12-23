"use client"

import { useActionState, useEffect } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ErrorMsgPaper, FormTextField } from "@/components/CustomMuiComponents";
import loginAction from "./action";
import NLink from "@/components/NLink"
import { NothingButtonBase } from "@/components/CustomMuiComponents";
import Divider from "@mui/material/Divider";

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
                    <input type="hidden" name="provider_id" value={"credentials"} />
                    <FormTextField label="メール" variant="filled" name="email" type="email" required />
                    <FormTextField label="パスワード" variant="filled" name="password" type="password" required
                        sx={{ mt: "20px" }} />
                    <Box sx={{ mt: "30px" }}>
                        <Button fullWidth type="submit" variant="contained" disableElevation disabled={pending}>ログイン</Button>
                    </Box>
                </form>
                <Box sx={{ mt: "15px", color: "linkBlue.main", display: "flex", justifyContent: "center" }}>
                    <NLink href="/signup">アカウントを作成する</NLink>
                </Box>
                <Divider sx={{mt:"30px"}}/>
                <form action={formAction}>
                    <input type="hidden" name="provider_id" value="google" />
                    <input type="hidden" name="callbackUrl" value={callbackUrl} />
                    <NothingButtonBase type="submit" disabled={pending} sx={{
                        mt: "20px", width: "100%", px: "20px", py: "10px",
                        display: "flex", columnGap: "15px",
                        border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px",
                        "&:hover": { backgroundColor: "" }
                    }}>
                        <img src="/img/Google_Favicon_2025.svg" style={{ width: "1.8em", height: "1.8em" }} />
                        <span>Googleでログインする</span>
                    </NothingButtonBase>
                </form>
            </Box>
        </Box>
    )
}
