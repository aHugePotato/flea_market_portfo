import Box from "@mui/material/Box";
import NavPanel from "../NavPanel";
import { connection } from "next/server";
import { auth } from "@/auth";
import Typography from "@mui/material/Typography";
import prisma from "@/lib/prisma";
import NLink from "@/components/NLink"
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Pagination from "@/components/Pagination";
import Image from "next/image";
import { getValidUserOrRedirect } from "@/utils/helpers";
import BackLink from "@/components/BackLink";

export const instant = false
export default async function FollowPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const sessionUser = await getValidUserOrRedirect(await auth())

    const curPage: number = Number(awaitedSearchParams.page || 1)
    const [folCount, userFollowing] = await Promise.all([
        prisma.follow.count({ where: { follower: sessionUser.id } }),
        prisma.follow.findMany({
            skip: (curPage - 1) * 15,
            take: 15,
            where: { follower: sessionUser.id },
            include: { user_follow_followingTouser: true }
        }),
    ])
    const pageCount = Math.ceil(folCount / 15)


    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="follow" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" }, }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "20px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            フォロー
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box component="ul" sx={{
                            listStyle: "none", p: 0, m: 0, pb: "75px",
                            "& li": {
                                borderTop: "1px solid", borderColor: "borderGray.main", height: "70px",
                                "&:last-child": { borderBottom: "1px solid", borderColor: "borderGray.main" },
                                "&:hover": { backgroundColor: "rgb(0 0 0 / 0.02)" },
                                "&>a": {
                                    width: "100%", height: "100%",
                                    display: "flex", alignItems: "center", justifyContent: "space-between",
                                    px: "10px",
                                }
                            }
                        }}>
                            {userFollowing.length ?
                                userFollowing.map(
                                    (a) => <Box key={a.id} component="li">
                                        <NLink href={`/user/${a.user_follow_followingTouser.id}`}>
                                            <Box sx={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                                <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "50px", height: "50px" }}>
                                                    <Image
                                                        src={a.user_follow_followingTouser.prof_pic_oid ?
                                                            process.env.R2_URL + a.user_follow_followingTouser.prof_pic_oid
                                                            : "/img/no_profile_pic.jpg"}
                                                        alt="プロフィール写真" fill loading="eager"
                                                        style={{ objectFit: 'cover' }}
                                                        sizes="50px">
                                                    </Image>
                                                </Box>
                                                <Typography sx={{ maxHeight: "1lh", overflow: "hidden", wordBreak: "break-all" }}>
                                                    {a.user_follow_followingTouser.name}
                                                </Typography>
                                            </Box>
                                            <ChevronRightIcon />
                                        </NLink>
                                    </Box>
                                ) :
                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                                    <Typography sx={{ color: "grey", py: "50px" }}>フォローがありません。</Typography>
                                </Box>}
                        </Box>
                        <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
                            <Pagination sx={{ display: pageCount > 1 ? null : "none" }}
                                color="primary" count={pageCount} page={curPage} basePath={"/mypage/follow"} />
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}