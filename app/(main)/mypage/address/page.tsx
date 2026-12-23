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
import Button from "@mui/material/Button";
import { DangerRedCardButton, GrayCardButton } from "@/components/CustomMuiComponents";
import Form from "next/form"
import setDefaultAction from "./setDefaultAction";
import { getValidUserOrRedirect } from "@/utils/helpers";
import BackLink from "@/components/BackLink";

export const instant = false
export default async function AddressPage() {
    await connection()
    const thisUser = await getValidUserOrRedirect(await auth())

    const addresses = await prisma.address.findMany({
        where: { user_id: thisUser!.id! },
        orderBy: [{ default: "desc" }, { updatedAt: "desc" }]
    })


    return (
        <Box sx={{
            display: "flex", justifyContent: "center", minWidth: 0,
            p: { xs: "5px", md: "50px" }, pt: { xs: "10px", md: "50px" }, pb: { xs: "75px", md: "75px" }
        }}>
            <Box sx={{
                minWidth: 0, width: "1080px",
                display: "grid", gridTemplateColumns: { xs: "1fr", md: "auto 1fr" }, gridTemplateRows: "1fr"
            }}>
                <NavPanel currentPage="address" sx={{ display: { xs: "none", md: "grid" } }} />
                <Box sx={{ px: { md: "50px" }, }}>
                    <Box sx={{ display: "flex", justifyContent: { xs: "center", md: "start" }, position: "relative", mb: "20px" }}>
                        <Box sx={{
                            position: "absolute", top: 0, left: 0,
                            display: { xs: "flex", md: "none" }, height: "100%", alignItems: "center"
                        }}>
                            <BackLink href="/mypage" hideLabel style={{ fontSize: "1.25em" }} />
                        </Box>
                        <Typography component="h1" variant="h6" sx={{ fontSize: { xs: "1.1em", md: "1.25em" } }}>
                            住所
                        </Typography>
                    </Box>
                    <Box sx={{ px: { xs: "10px", md: 0 } }}>
                        <Box component="ul" sx={{
                            listStyle: "none", p: 0, m: 0,
                            "&>li:not(:first-child)": { mt: "15px" }
                        }}>
                            {addresses.length ?
                                addresses.map(
                                    (a) =>
                                        <Box component="li" key={a.id} sx={{
                                            border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px"
                                        }}>
                                            <Box sx={{
                                                p: "10px", pb: "0", display: "flex", columnGap:"20px", alignItems: "center"
                                            }}>
                                                <Typography component="h2" sx={{ fontWeight: "600", fontSize: "1.1em" }}>{a.address_name}</Typography>
                                                {a.default && <Typography component="h2" sx={{ color: "gray", fontSize: "0.9em" }}>デフォルト</Typography>}
                                            </Box>
                                            <Box sx={{
                                                display: "grid", gridTemplateAreas: { xs: "'a' 'b'", md: "'a b'" },
                                                gridTemplateColumns: { md: "1fr auto" }, columnGap: "20px",
                                                px: "12px", py: "10px", pt: "4px"
                                            }}>
                                                <Box sx={{ pb: "10px" }}>
                                                    <Typography>{a.last_name}&nbsp;{a.first_name}&nbsp;&nbsp;{a.phone}</Typography>
                                                    <Typography>〒{Math.floor(a.postal_code / 10000)}-{a.postal_code % 10000}&#32;&#32;&#32;
                                                        {a.address1}{a.address2}{a.address3}</Typography>
                                                </Box>
                                                <Box sx={{
                                                    minWidth: 0,
                                                    display: "flex", flexDirection: { xs: "row", md: "column" }, gap: { xs: "5px", md: 0 },
                                                    justifyContent: { xs: "flex-end", md: "flex-start" }, flexWrap: "wrap", alignItems: "strech",
                                                    "&>*": { mt: { xs: "8px", md: "0px" }, },
                                                    "& .MuiButtonBase-root": {
                                                        "&:not(:first-child)": { mt: "5px" },
                                                        minWidth: "75px", height: { md: "2em" }, width: "90px",
                                                        fontWeight: "normal"
                                                    }
                                                }}>
                                                    {!a.default &&
                                                        <Form action={setDefaultAction}>
                                                            <input type="hidden" name="address_id" value={a.id} />
                                                            <GrayCardButton type="submit">デフォルト</GrayCardButton>
                                                        </Form>
                                                    }
                                                    <Form action="address/delete">
                                                        <input type="hidden" name="address_id" value={a.id} />
                                                        <input type="hidden" name="address_name" value={a.address_name} />
                                                        <DangerRedCardButton type="submit">削除</DangerRedCardButton>
                                                    </Form>
                                                </Box>
                                            </Box>
                                        </Box>
                                ) :
                                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                                    <Typography sx={{ color: "grey", pt: "50px" }}>住所がありません。</Typography>
                                </Box>}
                        </Box>
                        <Box sx={{ pt: addresses.length ? "40px" : "30px", "&>*": { mx: "auto", display: "block" } }}>
                            <Button variant="contained" disableElevation sx={{ width: "fit-content", height: "2.5em", mx: "auto", display: "flex" }}
                                disabled={addresses.length >= 10} LinkComponent={NLink} href="address/add">
                                新しい住所を登録する
                            </Button>
                            <Typography sx={{ mt: "5px", textAlign: "center", color: "gray", fontSize: "0.8em" }}>※最大10つ追加できます</Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}