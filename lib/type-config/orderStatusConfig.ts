import { green, grey, orange } from "@mui/material/colors";

export default {
    pending: { text: "支払い待ち", color: orange[50], textColor: orange[900] },
    paid: { text: "支払い済み", color: green[50], textColor: green[800] },
    completed: { text: "取引完了", color: grey[200], textColor: grey[900] },
    refunded: { text: "返金済み", color: grey[100], textColor: grey[700] },
} as const;
