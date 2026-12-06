import { blue, green, grey } from "@mui/material/colors";

export default {
    not_sent: { text: "発送準備中", color: grey[100], textColor: grey[900] },
    sent: { text: "発送済み", color: blue[50], textColor: blue[800] },
    delivered: { text: "配達完了", color: green[50], textColor: green[800] },
} as const;
