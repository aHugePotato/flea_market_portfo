"use client"

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { red } from "@mui/material/colors";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import Action from "./Action";

export default function () {
    return (
        <Box component="form" action={Action} sx={{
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
                    <FormControlLabel value="credit_card" control={<Radio />} label="クレジットカード"
                        sx={{
                            border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px",
                            mx: 0, pr: "10px", minHeight: "75px"
                        }}
                    />
                </RadioGroup>
            </FormControl>

            <Button type="submit" variant="contained" disableElevation sx={{
                width: "100%", mt: "50px"
            }}>
                チャージ</Button>
        </Box>
    )
}