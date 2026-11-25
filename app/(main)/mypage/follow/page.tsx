import Box from "@mui/material/Box";
import NavPanel from "../NavPanel";
import { connection } from "next/server";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Typography from "@mui/material/Typography";
import prisma from "@/lib/prisma";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import NLink from "@/components/NLink"
import { balance_transac_type } from "@/generated/prisma/enums"
import { green, red } from "@mui/material/colors";
import redirectToLogin from "@/lib/redirectToLogin";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Pagination from "@/components/Pagination";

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
    const likeCount = await prisma.follow.count({ where: { follower: sessionUser!.id } })
    const pageCount = Math.ceil(likeCount / 15)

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
                <Box>
                    <Box component="ul" sx={{
                        listStyle: "none", p: 0, m: 0, px: { md: "50px" }, pb: "75px",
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
                        {userFollowing.map(
                            (a) => <Box key={a.id} component="li">
                                <NLink href={`/user/${a.user_follow_followingTouser.id}`}>
                                    {a.user_follow_followingTouser.name}<ChevronRightIcon />
                                </NLink>
                            </Box>
                        )}
                    </Box>
                    <Box sx={{ mt: "30px", display: "flex", justifyContent: "center" }}>
                        <Pagination sx={{ display: userFollowing.length ? null : "none" }}
                            color="primary" count={pageCount} page={curPage} basePath={"/mypage/follow"} />
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}