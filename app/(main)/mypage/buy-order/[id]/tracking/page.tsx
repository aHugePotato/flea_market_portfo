import Box from "@mui/material/Box";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Stepper from "@mui/material/Stepper";
import Typography from "@mui/material/Typography";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import z, { object } from "zod";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { order_delivery_status } from "@/generated/prisma/enums";
import prisma from "@/lib/prisma";
import orderDeliveryStatusConfig from "@/lib/type-config/orderDeliveryStatusConfig";
import { dateToDateString, getValidUserOrRedirect } from "@/utils/helpers";

export const instant = false;

export default async function OrderTrackingPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    await connection();

    const thisUser = await getValidUserOrRedirect(await auth());

    const awaitedParams = await params;
    if (!z.object({ id: z.uuid() }).validate(awaitedParams)) notFound();

    const order = await prisma.order.findFirst({
        where: { id: awaitedParams.id, user_id: thisUser.id },
        select: {
            id: true,
            delivery_status: true,
            tracking_number: true,
            createdAt: true,
        },
    });
    if (!order) notFound();

    const currentStatus = orderDeliveryStatusConfig[order.delivery_status];
    const activeStep = Object.keys(orderDeliveryStatusConfig).indexOf(order.delivery_status);

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            pt: "10px", pb: "25px", px: "5px",
        }}>
            <Box sx={{ width: "100%", maxWidth: "900px", minWidth: 0 }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative", mt: "0px" }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href={`/mypage/sell-order/${order.id}`} hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>
                        配送状況
                    </Typography>
                </Box>

                <Box sx={{ px: "10px" }}>
                    <Box sx={{
                        mt: "20px",
                        border: "1px solid",
                        borderColor: "borderGray.main",
                        borderRadius: "8px",
                        p: { xs: "20px 15px", md: "30px" },
                    }}>
                        <Typography sx={{ color: currentStatus.textColor, mb: "25px" }}>{currentStatus.text}</Typography>
                        <Stepper activeStep={activeStep} alternativeLabel>
                            {Object.keys(orderDeliveryStatusConfig).map((status) => (
                                <Step key={status}>
                                    <StepLabel>{orderDeliveryStatusConfig[status as keyof typeof orderDeliveryStatusConfig].text}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                        <Box sx={{ mt: "35px", display: "grid", gap: "8px" }}>
                            <Typography sx={{ color: "grey" }}>
                                注文日: <Typography component="span" sx={{ color: "black" }}>{dateToDateString(order.createdAt)}</Typography>
                            </Typography>
                            <Typography sx={{ color: "grey" }}>
                                追跡番号: <Typography component="span" sx={{ color: "black" }}>{order.tracking_number ?? "未登録"}</Typography>
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
