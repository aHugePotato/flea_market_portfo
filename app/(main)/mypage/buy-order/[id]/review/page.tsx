import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z from "zod";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { order_status } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import redirectToLogin from "@/lib/redirectToLogin";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";

import ReviewForm from "./Form";
import { getValidUserOrRedirect } from "@/utils/helpers";

export const instant = false;

export default async function OrderReviewPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const session = await auth();
    const thisnUser = await getValidUserOrRedirect(session)

    const awaitedParams = await params;
    if (!z.object({ id: z.uuid() }).safeParse(awaitedParams).success) notFound();

    const order = await prisma.order.findFirst({
        where: { id: awaitedParams.id, user_id: thisnUser!.id },
        select: { id: true, status: true, delivery_status: true, rating: true },
    });
    if (!order) notFound();

    const canReview = order.status === order_status.paid &&
        orderDeliveryStatusConfig[order.delivery_status].order >= orderDeliveryStatusConfig.sent.order &&
        order.rating === null;
    if (!canReview) notFound();

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, pt: "10px", pb: "25px", px: { xs: "15px", md: "50px" } }}>
            <Box sx={{ width: "100%", maxWidth: "600px", minWidth: 0 }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative" }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href={`/mypage/buy-order/${order.id}`} hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>
                        受け取りと評価
                    </Typography>
                </Box>
                <Box sx={{ mt: "0px", border: "0px solid", borderColor: "borderGray.main", borderRadius: "8px", p: { xs: "20px 15px", md: "30px" } }}>
                    <ReviewForm orderId={order.id} />
                </Box>
            </Box>
        </Box>
    );
}
