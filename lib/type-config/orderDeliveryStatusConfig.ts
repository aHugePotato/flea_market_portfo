import { blue, green, grey } from "@mui/material/colors";

export default {
    not_sent: { order: 0, text: "発送準備中", color: grey[100], textColor: grey[900] },
    sent: { order: 1, text: "発送済み", color: "#F0F8FD", textColor: blue[800] },
    delivered: { order: 2, text: "配達完了", color: green[50], textColor: green[800] },
} as const;
