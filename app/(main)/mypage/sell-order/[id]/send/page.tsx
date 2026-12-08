import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z from "zod";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { order_delivery_status, order_status } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import { getValidUserOrRedirect } from "@/utils/helpers";

import SendItemForm from "./Form";

export const instant = false;

export default async function SendItemPage({ params }: { params: Promise<{ id: string }> }) {
    await connection();
    const seller = await getValidUserOrRedirect(await auth());
    const awaitedParams = await params;
    if (!z.object({ id: z.uuid() }).safeParse(awaitedParams).success) notFound();

    const order = await prisma.order.findFirst({
        where: { id: awaitedParams.id, seller_id: seller.id },
        select: { id: true, status: true, delivery_status: true },
    });
    if (!order || order.status !== order_status.paid || order.delivery_status !== order_delivery_status.not_sent) notFound();

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, pt: "10px", pb: "25px", px: { xs: "15px", md: "50px" } }}>
            <Box sx={{ width: "100%", maxWidth: "500px", minWidth: 0 }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative" }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href={`/mypage/sell-order/${order.id}`} hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>商品を発送する</Typography>
                </Box>
                <SendItemForm orderId={order.id} />
            </Box>
        </Box>
    );
}
