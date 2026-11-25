import { signIn, auth } from "@/auth"
import { AuthError } from "next-auth"
import { redirect } from "next/navigation"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormGroup from "@mui/material/FormGroup";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { red } from "@mui/material/colors";
import type { Metadata } from "next";
import { headers } from "next/headers";

export const metadata: Metadata = {
    title: "ログイン",
    description: "ログインページ",
}
const SIGNIN_ERROR_URL = "."
export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    let awaitedSearchParams = await searchParams
    let errMsg: string | null = null
    if (awaitedSearchParams.error == "CredentialsSignin")
        errMsg = "メールアドレスかパスワードが正しくありません。"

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
                {errMsg ?
                    <Paper variant="outlined" sx={{ mt: "50px", p: "5px", fontSize: "0.8em", color: red[900], backgroundColor: "#ffdbdb" }}>
                        {errMsg}
                    </Paper>
                    : null
                }
                <form style={{ marginTop: errMsg ? "20px" : "80px" }} action={async (formData) => {
                    "use server"
                    try {
                        await signIn("credentials", {
                            email: formData.get("email"),
                            password: formData.get("password"),
                            redirect: false
                        })
                    } catch (error) {
                        if (error instanceof AuthError) {
                            return redirect(`${SIGNIN_ERROR_URL}?error=${error.type}`)
                        }
                        throw error
                    }
                    const referer = (await headers()).get("referer")
                    const targetUrl = referer ? (new URLSearchParams((new URL(referer).searchParams))).get("callback") : null
                    redirect(targetUrl || "/")
                }}>
                    <TextField label="メール" variant="filled" name="email" type="email" required
                        sx={{
                            width: "100%",
                            "& label.Mui-focused": {
                                color: 'grey',
                            },
                            "&:has(:user-invalid) .MuiInputBase-root::after": {
                                borderBottomColor: red[300]
                            }
                        }} />
                    <TextField label="パスワード" variant="filled" name="password" type="password" required
                        sx={{
                            mt: "20px", width: "100%",
                            '& label.Mui-focused': {
                                color: 'grey',
                            },
                            "&:has(:user-invalid) .MuiInputBase-root::after": {
                                borderBottomColor: red[300]
                            }
                        }} />
                    <FormGroup sx={{ mt: "50px" }}>
                        <Button type="submit" variant="contained" disableElevation>ログイン</Button>
                    </FormGroup>
                </form>
            </Box>
        </Box>
    )
}