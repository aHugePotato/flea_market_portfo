import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { connection } from "next/server";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { getValidUserOrRedirect } from "@/utils/helpers";
import Form from "./Form";

export const instant = false;

export default async function PublishedAddPage() {
    await connection();
    await getValidUserOrRedirect(await auth());

    const [categories, itemConditions] = await Promise.all([
        prisma.category.findMany({ orderBy: { id: "asc" } }),
        prisma.item_condition.findMany({ orderBy: { order: "asc" } }),
    ]);

    return (
        <Box sx={{
            display: "flex",
            justifyContent: "center",
            alignContent: "center",
            p: "50px",
            px: { xs: "25px", md: "50px" },
        }}>
            <Box sx={{ "& > *": { display: "block" }, width: "100%", maxWidth: "550px" }}>
                <Typography component="h1" variant="h5" sx={{ fontWeight: "500", textAlign: "center" }}>
                    商品を出品
                </Typography>
                <Form categories={categories} itemConditions={itemConditions} />
            </Box>
        </Box>
    );
}
