"use client"
import Box from "@mui/material/Box";
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useRouter } from "next/navigation";
import deleteAction from "./deleteAction";
import { alpha } from "@mui/material/styles";

export default function ({ awaitedSearchParams }: { awaitedSearchParams: { [key: string]: string | string[] | undefined } }) {
    const router = useRouter()
    return (
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", p: "25px" }}>
            <Box sx={
                {
                    "&>*": { mx: "auto" },
                    "&>a": { color: "linkBlue.main", textDecoration: "underline" }
                }
            }>

                <WarningAmberRoundedIcon sx={{ display: "block", color: "warning.main", fontSize: "4em" }} />
                <Typography component="h1" variant="h6" sx={{
                    mt: "30px", textAlign: "center",
                    "&::before": { content: "''", width: "0.5em", display: "inline-block" }
                }}>
                    {`${awaitedSearchParams.address_name}を削除しますか。`}
                </Typography>
                <Box component="form" action={deleteAction}>
                    <input type="hidden" name="address_id" value={awaitedSearchParams.address_id} />
                    <Button type="submit" variant="contained" disableElevation
                        sx={{ height: "2.5em", minWidth: "150px", mt: "40px",display:"flex", mx: "auto"}}>
                        削除する
                    </Button>
                </Box>
                <Button variant="outlined" disableElevation
                    sx={{ height: "2.5em", minWidth: "150px", mt: "10px", display: "flex", mx: "auto",
                        color: "black",
                        border: "1px solid", borderRadius: "4px", borderColor: "gray",
                        "&:hover": { backgroundColor: alpha("#000000", 0.04) }
                     }}
                    onClick={e => { window.history.length > 1 ? window.history.go(-1) : router.push("/mypage/address") }}>
                    キャンセル
                </Button>
            </Box>
        </Box >
    )
}