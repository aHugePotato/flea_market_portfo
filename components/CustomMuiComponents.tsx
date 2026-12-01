"use client"
import theme from "@/theme";
import Button, { ButtonProps } from "@mui/material/Button";
import Chip, { ChipProps } from "@mui/material/Chip";
import IconButton from "@mui/material/IconButton";
import { alpha, styled } from "@mui/material/styles";

export const CustomIconButton = styled(IconButton)((theme) => ({
    borderRadius: "0.4em",
})) as typeof IconButton

export const OutlinedGrayButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: "black",
    border: "1px solid", borderRadius: "4px", borderColor: "gray",
    "&:hover": { backgroundColor: alpha("#000000", 0.04) }
}))

export const OutlinedGrayCardButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: "black",
    border: "1px solid", borderRadius: "1000px", borderColor: "gray",
    height: "2.25em",
    "&:hover": { backgroundColor: alpha("#000000", 0.04) }
}))

export const OutlinedDangerRedCardButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: theme.palette.dangerRed.main,
    border: "1px solid", borderRadius: "1000px", borderColor: theme.palette.dangerRed.main,
    height: "2.25em",
    "&:hover": { backgroundColor: alpha(theme.palette.dangerRed.main, 0.08) }
}))

export const PrimaryCardButton = function (props: ButtonProps) {
    return <Button variant="contained" {...props} disableElevation
        sx={{ borderRadius: "1000px", height: "2.25em", ...(props.sx) }}></Button>
}

export const StatusChip = styled(Chip)<ChipProps>(({ theme }) => ({
    display: "flex", width: "fit-content", height: "1.8em",
    borderRadius: "5px",
    "& .MuiChip-label": { paddingLeft: "8px", paddingRight: "8px" }
}))