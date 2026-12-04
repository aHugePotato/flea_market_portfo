import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Form from "./Form";
import { connection } from "next/server";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import redirectToLogin from "@/lib/redirectToLogin";

export const instant = false
export default async function () {
    await connection()
    const session = await auth()
    const sessionUser = session?.user ?? null
    if (!sessionUser)
        await redirectToLogin()

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignContent: "center", p: "50px", px: { xs: "25px", md: "50px" } }}>
            <Box sx={{ "& > *": { display: "block", }, width: "100%", maxWidth: "450px", }}>
                <Typography component="h1" variant="h5" sx={{ fontWeight: "500", textAlign: "center", }}>新しい住所を登録</Typography>
                <Form />
            </Box>
        </Box>
    )
}