"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useActionState, useState } from "react";

import sendItemAction from "./action";

export default function SendItemForm({ orderId }: { orderId: string }) {
    const [sent, setSent] = useState(false);
    const [, formAction, isPending] = useActionState(sendItemAction, null);

    return (
        <Box component="form" action={formAction} sx={{ mx: { xs: "10px", md: "20px" }, mt: "100px", display: "grid", gap: "25px" }}>
            <input type="hidden" name="order_id" value={orderId} />
            <input type="hidden" name="sent" value={sent ? "true" : "false"} />
            <Box>
                <Typography sx={{ fontWeight: "600", mb: "8px" }}>発送確認</Typography>
                <FormControlLabel
                    control={<Checkbox checked={sent} onChange={(event) => setSent(event.target.checked)} />}
                    label="商品を発送しました"
                />
            </Box>
            <Box>
                <Typography component="label" htmlFor="mypage/sell-order/send-tracking" sx={{ fontWeight: "600" }}>
                    追跡番号
                </Typography>
                <TextField
                    id="mypage/sell-order/send-tracking"
                    name="tracking_number"
                    variant="standard"
                    fullWidth
                    placeholder="追跡番号を入力（任意）"
                    slotProps={{ htmlInput: { maxLength: 35 } }}
                    sx={{ mt: "10px", "&:has(:user-invalid) .MuiInputBase-root::after": { borderBottomColor: "error.light" } }}
                />
            </Box>
            <Button type="submit" variant="contained" disableElevation disabled={!sent || isPending} sx={{ mt: "25px" }}>
                {isPending ? "送信中..." : "送信する"}
            </Button>
        </Box>
    );
}
