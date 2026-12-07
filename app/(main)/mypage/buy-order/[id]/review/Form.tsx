"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import { useActionState, useState } from "react";

import reviewAction from "./action";

export default function ReviewForm({ orderId }: { orderId: string }) {
    const [received, setReceived] = useState(false);
    const [rating, setRating] = useState<number | null>(null);
    const [state, formAction, isPending] = useActionState(reviewAction, null);

    return (
        <Box component="form" action={formAction} sx={{ mt: "100px", display: "grid", gap: "25px" }}>
            <input type="hidden" name="order_id" value={orderId} />
            <input type="hidden" name="received" value={received ? "true" : "false"} />
            <Box>
                <Typography sx={{ fontWeight: "600", mb: "8px" }}>受け取り確認</Typography>
                <FormControlLabel
                    control={<Checkbox checked={received} onChange={(event) => setReceived(event.target.checked)} />}
                    label="商品を受け取りました。"
                />
            </Box>
            <Box>
                <Typography sx={{ fontWeight: "600", mb: "8px" }}>評価</Typography>
                <Rating name="rating" value={rating} onChange={(_, value) => setRating(value)}
                    sx={{ fontSize: "1.75em" }} />
                <input type="hidden" name="rating" value={rating ?? ""} />
            </Box>
            {state?.message && <Typography color="error">{state.message}</Typography>}
            <Button type="submit" variant="contained" disableElevation
                disabled={!received || rating === null || isPending} sx={{ mt: "25px" }}>
                {isPending ? "送信中..." : "送信する"}
            </Button>
        </Box>
    );
}
