import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { connection } from "next/server";

import { auth } from "@/auth";
import BackLink from "@/components/BackLink";
import { getValidUserOrRedirect } from "@/utils/helpers";
import Form from "./Form";

export const instant = false;

export default async function AccountEditPage() {
    await connection();
    const user = await getValidUserOrRedirect(await auth());
    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            pt: "10px", pb: "25px", px: { xs: "15px", md: "50px" }
        }}>
            <Box sx={{ width: "100%", maxWidth: "550px" }}>
                <Box sx={{ display: "flex", justifyContent: "center", position: "relative" }}>
                    <Box sx={{ position: "absolute", top: 0, left: 0, display: "flex", height: "100%", alignItems: "center" }}>
                        <BackLink href="/mypage/account" hideLabel style={{ fontSize: "1.25em" }} />
                    </Box>
                    <Typography component="h1" variant="h6" sx={{ fontSize: "1.1em" }}>
                        編集
                    </Typography>
                </Box>
                <Form
                    key={JSON.stringify([user.name, user.description, user.prof_pic_oid])}
                    name={user.name}
                    description={user.description}
                    profilePictureObjectId={user.prof_pic_oid}
                    objectBaseUrl={process.env.R2_URL!}
                />
            </Box>
        </Box>
    );
}
