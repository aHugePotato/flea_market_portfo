"use client"

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { grey, red } from "@mui/material/colors";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import action from "./action";
import { OutlinedGrayButton } from "@/components/CustomMuiComponents";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import prefectures from "@/lib/prefectures";
import InputLabel from "@mui/material/InputLabel";
import { useActionState, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import Paper from "@mui/material/Paper";

export default function () {
    const [postalCode, setPostalCode] = useState("")
    const [address1, setAddress1] = useState("東京都")
    const [address2, setAddress2] = useState("")
    const [address3, setAddress3] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [errState, dispatchAction, pending] = useActionState(action, null)

    return (
        <Box component="form" action={dispatchAction} sx={{
            mt: "50px",
            "&>*:not(:first-child)": { mt: "30px" }
        }}>
            {errState && <Paper variant="outlined" sx={{ mt: "50px", p: "5px", fontSize: "0.8em", color: red[900], backgroundColor: "#ffdbdb" }}>
                {`不明なエラーが発生しました。入力をチェックしてください。`}
            </Paper>}
            <Box>
                <Typography component="label" htmlFor="mypage/address/add-address_name">住所名</Typography>
                <TextField name="address_name" variant="standard" required
                    placeholder="住所1"
                    slotProps={{ htmlInput: { minLength: 1, maxLength: 64, } }}
                    id="mypage/address/add-address_name" sx={{
                        mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light"
                        }
                    }} />
            </Box>
            <Box sx={{ display: "flex", gap: "20px" }}>
                <Box>
                    <Typography component="label" htmlFor="mypage/address/add-fname">姓</Typography>
                    <TextField name="last_name" variant="standard" required
                        placeholder="山田"
                        slotProps={{ htmlInput: { minLength: 1, maxLength: 32, } }}
                        id="mypage/address/add-fname" sx={{
                            mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                                borderBottomColor: "error.light"
                            }
                        }} />
                </Box>
                <Box>
                    <Typography component="label" htmlFor="mypage/address/add-lname">名</Typography>
                    <TextField name="first_name" variant="standard" required
                        placeholder="太郎"
                        slotProps={{ htmlInput: { minLength: 1, maxLength: 32, } }}
                        id="mypage/address/add-lname" sx={{
                            mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                                borderBottomColor: "error.light"
                            }
                        }} />
                </Box>

            </Box>
            <Box>
                <Typography component="label" htmlFor="mypage/address/add-phone">電話番号</Typography>
                <TextField name="phone" variant="standard" required
                    placeholder="09012345678"
                    slotProps={{ htmlInput: { minLength: 5, maxLength: 11, inputMode: "numeric", pattern: "[0-9]*" } }}
                    id="mypage/address/add-phone" sx={{
                        mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light"
                        }
                    }} />
            </Box>
            <Box sx={{ display: "flex", gap: "20px", alignItems: "center", pt: "20px" }}>
                <Typography component="label" htmlFor="mypage/address/add-postal">郵便番号</Typography>
                <TextField name="postal_code" variant="standard" required placeholder="1120004"
                    slotProps={{ htmlInput: { minLength: 7, maxLength: 7, inputMode: "numeric", pattern: "[0-9]*" } }}
                    id="mypage/address/add-postal" sx={{
                        width: "100px", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light",
                        }
                    }}
                    value={postalCode} onChange={e => setPostalCode(e.target.value)} />
                <OutlinedGrayButton disabled={isLoading} onClick={async () => {
                    setIsLoading(true)
                    try {
                        const response = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalCode}&limit=1`);
                        if (!response.ok)
                            throw new Error("");
                        const result = await response.json();
                        setAddress1(result.results[0].address1)
                        setAddress2(result.results[0].address2)
                        setAddress3(result.results[0].address3)
                        console.log(response)
                    } catch (error) {
                        console.log((error as Error).message);
                    } finally { setIsLoading(false) }
                    setIsLoading(false)
                }}>住所を検索</OutlinedGrayButton>
            </Box>
            <Box >
                <Typography component="label">都道府県</Typography>
                <FormControl fullWidth sx={{ mt: "5px" }}>
                    <Select MenuProps={{
                        sx: {
                            maxHeight: "300px",
                            "& .MuiMenuItem-root": { backgroundColor: "white" },
                            "& .MuiMenuItem-root.Mui-selected,& .MuiMenuItem-root.Mui-selected:hover": { backgroundColor: "#F0F0F0" },
                        }
                    }}
                        value={address1} name="address1" onChange={e => setAddress1(e.target.value)}
                    >
                        {prefectures.map(a => <MenuItem key={a} value={a}>{a}</MenuItem>)}
                    </Select>
                </FormControl>
            </Box>
            <Box>
                <Typography component="label" htmlFor="mypage/address/add-address2">市区町村、区</Typography>
                <TextField name="address2" variant="standard" required
                    placeholder="文京区、大阪市浪速区" slotProps={{ htmlInput: { minLength: 2, maxLength: 64, } }}
                    id="mypage/address/add-address2" sx={{
                        mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light"
                        }
                    }}
                    value={address2} onChange={e => setAddress2(e.target.value)} />
            </Box>
            <Box>
                <Typography component="label" htmlFor="mypage/address/add-address3">それ以降の住所</Typography>
                <TextField name="address3" variant="standard" required
                    placeholder="後楽1-3-61"
                    slotProps={{ htmlInput: { minLength: 2, maxLength: 64, } }}
                    id="mypage/address/add-address3" sx={{
                        mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light"
                        }
                    }}
                    value={address3} onChange={e => setAddress3(e.target.value)} />
            </Box>
            <Box>
                <FormControlLabel control={<Checkbox defaultChecked name="default" value="true"
                    sx={{ color: "gray", "&.Mui-checked": { color: grey[700] } }} />}
                    sx={{ mx: 0, justifyContent: "space-between" }}
                    label="デフォルトにする" labelPlacement="start" />
            </Box>
            <Button type="submit" variant="contained" disableElevation disabled={pending} sx={{
                "&.MuiButtonBase-root": { display: "flex", width: "100%", mt: "50px", mb: "80px" }
            }}>
                登録する</Button>
        </Box>
    )
}