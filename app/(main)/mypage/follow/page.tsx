import Box from "@mui/material/Box";
import NavPanel from "../NavPanel";
import { connection } from "next/server";
import { auth } from "@/auth";
import Typography from "@mui/material/Typography";
import prisma from "@/lib/prisma";
import NLink from "@/components/NLink"
import redirectToLogin from "@/lib/redirectToLogin";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Pagination from "@/components/Pagination";
import Image from "next/image";

export const instant = false
export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    await connection()
    const session = await auth()
    const sessionUser = session?.user ?? null
    if (!sessionUser)
        await redirectToLogin()

    const curPage: number = Number(awaitedSearchParams.page || 1)
    const folCount = await prisma.follow.count({ where: { follower: sessionUser!.id } })
    const pageCount = Math.ceil(folCount / 15)

    const userFollowing = await prisma.follow.findMany({
        skip: (curPage - 1) * 15,
        take: 15,
        where: { follower: sessionUser!.id! },
        include: { user_follow_followingTouser: true }
    })


    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, p: { xs: "25px", md: "50px" } }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="follow" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" },}}>
                    <Typography component="h1" variant="h6" sx={{mb: "20px" }}>
                        フォロー
                    </Typography>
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
                                <Typography sx={{ color: "grey", py: "50px" }}>フォロワーがありません。</Typography>
                            </Box>}
                    </Box>
                    <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
                        <Pagination sx={{ display: pageCount > 1 ? null : "none" }}
                            color="primary" count={pageCount} page={curPage} basePath={"/mypage/follow"} />
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}