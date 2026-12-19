import { auth } from "@/auth";
import Image from "next/image";
import { connection } from "next/server";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import NavPanel from "../NavPanel";
import { getValidUserOrRedirect } from "@/utils/helpers";
import { ContainedGreyButton } from "@/components/CustomMuiComponents";
import NLink from "@/components/NLink"
import BackLink from "@/components/BackLink";

export const instant = false;

export default async function BasicInfoPage() {
    await connection();
    const thisUser = await getValidUserOrRedirect(await auth());

    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="account" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ minWidth: 0, px: { md: "50px" } }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "30px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            アカウント
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                            <Typography component="h2" variant="h6" sx={{ fontSize: "1.15em" }}>
                                基本情報
                            </Typography>
                            <NLink href="/mypage/account/edit">
                                <ContainedGreyButton sx={{ py: "0.3em" }} startIcon={<EditRoundedIcon />}>
                                    編集する
                                </ContainedGreyButton>
                            </NLink>
                        </Box>
                        <Box sx={{
                            display: "flex", alignItems: "center", mt: "20px", mb: "20px"
                        }}>
                            <Box sx={{
                                position: "relative", borderRadius: "50%", overflow: "hidden",
                                width: "80px", height: "80px", border: "1px solid", borderColor: "borderGray.main"
                            }}>
                                <Image
                                    src={thisUser.prof_pic_oid ? process.env.R2_URL + thisUser.prof_pic_oid : "/img/no_profile_pic.jpg"}
                                    alt="プロフィール写真" fill loading="eager" style={{ objectFit: "cover" }}
                                    sizes="80px"
                                />
                            </Box>
                        </Box>
                        <Box component="dl" sx={{
                            m: 0,
                            "&>div": {
                                px: "0.25em", display: "grid", gridTemplateColumns: { xs: "auto 1fr" },
                                columnGap: "5%", py: "14px", borderTop: "1px solid", borderColor: "borderGray.main",
                            },
                            "&>div:last-child": { borderBottom: "1px solid", borderColor: "borderGray.main" },
                            "& dt": { fontWeight: 500, overflowWrap: "anywhere" },
                            "& dd": { textAlign: "right", overflowWrap: "anywhere", whiteSpace: "pre-wrap" },
                        }}>
                            <Box component="div">
                                <Typography component="dt">ユーザー名</Typography>
                                <Typography component="dd">{thisUser.name}</Typography>
                            </Box>
                            <Box component="div">
                                <Typography component="dt">ユーザーID</Typography>
                                <Typography component="dd">{thisUser.id}</Typography>
                            </Box>
                            <Box component="div">
                                <Typography component="dt">メールアドレス</Typography>
                                <Typography component="dd">{thisUser.email}</Typography>
                            </Box>
                            <Box component="div" sx={{
                                "&:not(.specificityup)": {
                                    gridTemplateColumns: "auto auto",
                                    justifyContent: "space-between"
                                }
                            }}>
                                <Typography component="dt">自己紹介</Typography>
                                <Typography component="dd" >
                                    {thisUser.description || "なし"}
                                </Typography>
                            </Box>
                        </Box>
                        <Typography component="h2" variant="h6" sx={{ mt: "30px", fontSize: "1.15em" }}>
                            ログイン・セキュリティ
                        </Typography>
                        <Box component="ul" sx={{
                            listStyle: "none", p: 0, m: 0, mt: "20px",
                            "& li": {
                                borderTop: "1px solid", borderColor: "borderGray.main",
                                "&:last-child": { borderBottom: "1px solid", borderColor: "borderGray.main" },
                                "&:hover": { backgroundColor: "rgb(0 0 0 / 0.02)" },
                                "&>a": {
                                    width: "100%", height: "100%",
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                    px: "10px", py: "14px",
                                }
                            },
                        }}>
                            <Box component="li">
                                <NLink href="/mypage/account/password-reset">
                                    パスワード変更<ChevronRightIcon />
                                </NLink>
                            </Box>
                            <Box component="li" sx={{ color: "dangerRed.main", }}>
                                <NLink href="/mypage/account/delete">
                                    アカウントを削除する<ChevronRightIcon sx={{ color: "black" }} />
                                </NLink>
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
