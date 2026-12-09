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
import Pagination from "@/components/Pagination";

export const instant = false
export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    await connection()
    const awaitedSearchParams = await searchParams
    const session = await auth()
    const sessionUser = session?.user ?? null
    if (!sessionUser)
        await redirectToLogin()
    const likeCount = await prisma.balance_transac.count({ where: { user_id: sessionUser!.id } })
    const curPage: number = Number(awaitedSearchParams.page || 1)
    const pageCount = Math.ceil(likeCount / 15)
    let thisUser = await prisma.user.findUnique({
        where: { id: sessionUser!.id! },
        include: {
            balance_transac: {
                skip: (curPage - 1) * 15,
                take: 15,
                orderBy: {createdAt:"desc"}
            },
        }
    })

    return (
        <Box sx={{ display: "flex", justifyContent: "center", minWidth: 0, p: { xs: "25px", md: "50px" } }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="wallet" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" } }}>
                    <Box sx={{
                        display: "flex", justifyContent: "center", alignItems: "center",
                        minHeight: "300px", py: "50px",
                    }}>
                        <Box sx={
                            {
                                "& > *": { mx: "auto", display: "block" },
                                "& > h1,h2,h3,h4,h5,h6,p": { textAlign: "center" }
                            }
                        }>
                            <Typography component="h1" variant="h6" sx={{ fontWeight: "normal" }}>残高</Typography>
                            <Typography sx={{
                                fontSize: "2.5em", "&::after": { content: "''", display: "inline-block", width: "0.3em" }
                            }} >
                                ￥{thisUser!.balance}
                            </Typography>
                            <NLink href="/mypage/wallet/topup" aria-label="チャージ" style={{ width: "fit-content" }}>
                                <Button variant="contained" disableElevation sx={{ mt: "30px", height: "2.25em" }}>+ チャージ</Button>
                            </NLink>
                        </Box>
                    </Box>
                    <Divider />
                    <Typography component="h2" variant="h6" sx={{ mt: "15px" }}>履歴</Typography>
                    <Box component="ul" sx={{
                        listStyle: "none", p: 0, m: 0, mt: "10px",
                        "& li": {
                            height: "50px",
                            display: "flex", alignItems: "center", justifyContent: "space-between",
                            borderTop: "1px solid", borderColor: "#E8E8E8"
                        }
                    }}>
                        {thisUser!.balance_transac.length ?
                            thisUser!.balance_transac.map(a =>
                                <Box component="li" key={a.id}>
                                    <Box>
                                        {{ "topup": "チャージ", "buy": "購入", "sell": "売上" }
                                        [balance_transac_type[a.type]]}
                                    </Box>
                                    <Box sx={{
                                        color: { "topup": green[400], "buy": red[300], "sell": red[300] }
                                        [balance_transac_type[a.type]],
                                        fontWeight: "bold"
                                    }}>
                                        {{ "topup": "+", "buy": "-", "sell": "+" }[balance_transac_type[a.type]]}{a.amount}
                                    </Box>
                                </Box>
                            ) :
                            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                                <Typography sx={{ color: "grey", py: "50px" }}>履歴がありません。</Typography>
                            </Box>
                        }
                    </Box>
                    <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
                        <Pagination sx={{ display: pageCount > 1 ? null : "none" }}
                            color="primary" count={pageCount} page={curPage} basePath={"/mypage/wallet"} />
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}