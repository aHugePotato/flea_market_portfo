import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import NLink from "@/components/NLink"
import DoneIcon from '@mui/icons-material/Done';

export const instant = false
export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams

    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: "25px" }}>
            <Box sx={
                {
                    "&>*": { mx: "auto" },
                    "&>a": { color: "linkBlue.main", textDecoration: "underline" }
                }
            }>

                <DoneIcon sx={{ display: "block", color: "success.light", fontSize: "4em" }} />
                <Typography component="h1" variant="h5" sx={{mt:"30px", textAlign: "center" }}>
                    {awaitedSearchParams.amount}円のチャージが成功しました。
                </Typography>
                <NLink href="/mypage/wallet" style={{ display: "block", width: "fit-content", marginTop: "20px" }}>財布ページに戻る</NLink>
            </Box>
        </Box >
    )
}