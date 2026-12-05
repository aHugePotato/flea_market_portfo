import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Form from "./Form";
import { connection } from "next/server";
import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import redirectToLogin from "@/lib/redirectToLogin";
import z from "zod"
import prisma from "@/lib/prisma";
import { item_status } from "@/generated/prisma/enums";
import getItem from "./getItem";

export const instant = false
export default async function ({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    await connection()
    const session = await auth()
    const sessionUser = session?.user ?? null
    if (!sessionUser)
        await redirectToLogin()
    const thisUser = await prisma.user.findUnique({ where: { id: sessionUser!.id } })
    if (!thisUser)
        await redirectToLogin()
    const awaitedParams = await params
    if (!z.object({ id: z.uuid() }).validate(awaitedParams))
        notFound()
    const thisItem = await getItem(awaitedParams.id)
    if (!thisItem || thisItem.status !== item_status.listed || thisItem.user_id === thisUser?.id)
        notFound()
    const addresses = await prisma.address.findMany({
        where: { user_id: thisUser!.id! },
        orderBy: [{ default: "desc" }, { updatedAt: "desc" }]
    })

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", alignContent: "center", minWidth: 0,
            py: "25px", px: { xs: "15px", md: "50px" }
        }}>
            <Box sx={{ "& > *": { display: "block", }, width: "100%", maxWidth: "800px", }}>
                <Form thisItem={thisItem} imgUrlBase={process.env.R2_URL!} addresses={addresses} balance={thisUser!.balance} />
            </Box>
        </Box>
    )
}