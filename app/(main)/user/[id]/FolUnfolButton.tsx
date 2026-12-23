"use client"
import Button from "@mui/material/Button";
import { alpha, useTheme } from "@mui/material/styles";

export default function FolUnfolButton({ following, IsUserSelf }: { following: boolean, IsUserSelf: boolean }) {
    const theme = useTheme()
    return (<Button type="submit" variant={following ? "outlined" : "contained"} disableElevation sx={{
        height: "2.5em", display: IsUserSelf ? "none" : null,
        color: following ? "dangerRed.main" : null,
        borderColor: following ? "dangerRed.main" : null,
        "&:hover": { backgroundColor: following ? alpha(theme.palette.dangerRed.main, 0.08) : null }
    }}>{following ? "アンフォロワー" : "+ フォロワー"}</Button>
    )
}