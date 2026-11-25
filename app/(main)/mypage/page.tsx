import { auth } from "@/auth";
import Box from "@mui/material/Box";
import { redirect } from "next/navigation"
import Image from "next/image";
import { connection } from "next/server";
import Typography from "@mui/material/Typography";
import NLink from "@/components/NLink"
import { blue, lightBlue } from "@mui/material/colors";
import LinkIcon from '@mui/icons-material/Link';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import type { Metadata } from "next";
import redirectToLogin from "@/lib/redirectToLogin";
import pathToNameObj from "./pathToNameObj";

export const instant = false
export const metadata: Metadata = {
    title: "マイページ",
    description: "マイページ",
}

export default async function () {
    await connection()
    const session = await auth()
    const thisUser = session?.user ?? null
    if (!thisUser)
        await redirectToLogin()

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, py: "50px", px: { xs: "25px", md: "50px" } }}>
            <Box sx={{ width: "100%", maxWidth: "700px", }}>
                <Box sx={{ display: "flex", justifyContent: "center", p: "25px" }}>
                    <Box sx={{ "&>*": { mx: "auto" }, }}>
                        <Box sx={{
                            position: "relative", borderRadius: "50%", overflow: "hidden",
                            width: "120px", height: "120px", border: "1px solid", borderColor: "borderGray.main"
                        }}>
                            <Image
                                src={thisUser!.image ? process.env.R2_URL + thisUser!.image : "/img/no_profile_pic.jpg"}
                                alt="プロフィール写真" fill loading="eager"
                                style={{ objectFit: 'cover' }}
                                sizes="200px">
                            </Image>
                        </Box>
                        <Typography variant="h6" sx={{
                            mt: "15px", maxWidth: "225px", overflow: "hidden", overflowWrap: "anywhere",
                            textAlign: "center", wordBreak: "break-all",
                        }}>
                            {thisUser!.name}
                        </Typography>
                        <NLink href={`/user/${thisUser!.id}`} style={{
                            marginTop: "20px", display: "block"
                        }}>
                            <Box sx={{
                                display: "flex", justifyContent: "center", alignItems: "center", gap: "2px",
                                color: "linkBlue.main", textDecoration: "underline", textAlign: "center",
                            }
                            }><LinkIcon />出品者ページ</Box>
                        </NLink>
                    </Box>
                </Box>
                <Box component="ul" sx={{
                    listStyle: "none", p: 0, m: 0, mt: "30px", pb: "75px",
                    "& li": {
                        borderTop: "1px solid", borderColor: "borderGray.main", height: "60px",
                        "&:last-child": { borderBottom: "1px solid", borderColor: "borderGray.main" },
                        "&:hover": { backgroundColor: "rgb(0 0 0 / 0.02)" },
                        "&>a": {
                            width: "100%", height: "100%",
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            px: "10px",
                        }
                    }
                }}>
                    {Object.entries(pathToNameObj).map(
                        ([k, v]) => <Box key={k} component="li">
                            <NLink href={`/mypage/${k}`}>{v}<ChevronRightIcon /></NLink>
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    )
}