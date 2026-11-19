import { signIn, auth } from "@/auth"
import { AuthError } from "next-auth"
import { redirect } from "next/navigation"
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormGroup from "@mui/material/FormGroup";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

const SIGNIN_ERROR_URL = "."

export default function () {
    return (
        <Box sx={{
            minHeight: "100vh",
            py: "50px",
            px: { xs: 0, md: "50px" },
            display: "flex", justifyContent: "center", alignItems: "center",
        }}>
            <Box sx={{
                p: "50px", width: { xs: "max(100%, 500px)", md: "450px" }, minHeight: "600px",
                textAlign: "center"
            }}>
                <Typography variant="h5" component="h1" sx={{
                    fontWeight: "bold"
                }}>ログイン</Typography>
                <form action={async (formData) => {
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
                    redirect("/")
                }}>
                    <TextField label="メール" variant="filled" name="email" type="email" required
                        sx={{
                            mt: "80px", width: "100%",
                            "& label.Mui-focused": {
                                color: 'grey',
                            },
                        }} />
                    <TextField label="パスワード" variant="filled" name="password" type="password" required
                        sx={{
                            mt: "20px", width: "100%",
                            '& .MuiInputLabel-root.Mui-focused': {
                                color: 'grey',
                            },

                        }} />
                    <FormGroup sx={{ mt: "50px" }}>
                        <Button type="submit" variant="contained" disableElevation>ログイン</Button>
                    </FormGroup>
                </form>
            </Box>
        </Box>
    )
}