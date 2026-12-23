"use client"

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { red } from "@mui/material/colors";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import action from "./action";
import { OutlinedFormControlLabel } from "@/components/CustomMuiComponents";

export default function WalletTopupForm() {
    return (
        <Box component="form" action={action} sx={{
            mt: "100px",
            "&>*": { display: "block" }
        }}>
            <Typography component="label" htmlFor="mypage/wallet/topup-amount">金額</Typography>
            <TextField type="number" name="amount" variant="standard" required
                slotProps={{
                    htmlInput: { min: "100" },
                    input: {
                        startAdornment: <InputAdornment position="start">￥</InputAdornment>,
                    },
                }}
                id="mypage/wallet/topup-amount" sx={{
                    mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                        borderBottomColor: "error.light"
                    }
                }} />

            <FormControl component="fieldset" sx={{ mt: "40px", width: "100%" }}>
                <FormLabel component="legend" id={`mypage/wallet/topup-method-label`} sx={{
                    color: "inherit", "&.MuiFormLabel-root.Mui-focused": { color: "inherit" }
                }}>
                    お支払方法
                </FormLabel>
                <RadioGroup
                    aria-labelledby={`mypage/wallet/topup-method-label`}
                    defaultValue="credit_card" name="payment_method"
                    sx={{ mt: "15px", gap:"10px"}}
                >
                    <OutlinedFormControlLabel value="credit_card" control={<Radio />} label="クレジットカード"/>
                </RadioGroup>
            </FormControl>

            <Button type="submit" variant="contained" disableElevation sx={{
                width: "100%", mt: "50px"
            }}>
                チャージ</Button>
        </Box>
    )
}
