"use client"
import theme from "@/theme";
import Button, { ButtonProps } from "@mui/material/Button";
import ButtonBase, { ButtonBaseProps } from "@mui/material/ButtonBase";
import Chip, { ChipProps } from "@mui/material/Chip";
import FormControl, { FormControlProps } from "@mui/material/FormControl";
import FormControlLabel, { FormControlLabelProps } from "@mui/material/FormControlLabel";
import IconButton from "@mui/material/IconButton";
import Paper, { PaperProps } from "@mui/material/Paper";
import Rating, { RatingProps } from "@mui/material/Rating";
import Select, { SelectProps } from "@mui/material/Select";
import TextField from "@mui/material/TextField";
import Typography, { TypographyProps } from "@mui/material/Typography";
import StarBorderRoundedIcon from "@mui/icons-material/StarBorderRounded";
import StarRoundedIcon from "@mui/icons-material/StarRounded";
import { alpha, styled } from "@mui/material/styles";
import { grey, red } from "@mui/material/colors";
import Alert, { AlertProps } from "@mui/material/Alert";

export const CustomIconButton = styled(IconButton)((theme) => ({
    borderRadius: "0.4em",
})) as typeof IconButton

export const NothingButtonBase = styled(ButtonBase)<ButtonBaseProps & { href?: string }>({
    fontSize: "inherit", lineHeight: "inherit", font: "inherit",
    display: "block", width: "auto", textAlign: "left"
})

export const FocusGreyFormControl = styled(FormControl)<FormControlProps>(({ theme }) => ({
    "& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline, & .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline": {
        border: "1px solid",
        borderColor: theme.palette.borderGray.main,
    },
}));

export const FormTextField = styled(TextField)(({ theme }) => ({
    width: "100%",
    "& label.Mui-focused": {
        color: "grey",
    },
    "&:has(:user-invalid,.Mui-error)": {
        "& .MuiInputBase-root::after,& .MuiInputBase-root::before":
            { borderBottomColor: theme.palette.error.light, }
    },
}));

export const OutlinedFormControlLabel = styled(FormControlLabel)<FormControlLabelProps>(({ theme }) => ({
    border: "1px solid",
    borderColor: theme.palette.borderGray.main,
    borderRadius: "8px",
    margin: 0,
    paddingRight: "10px",
    paddingTop: "15px",
    paddingBottom: "15px",
}));

export function GreySelect<Value = unknown>(props: SelectProps<Value>) {
    return <Select<Value> {...props}
        MenuProps={{
            anchorOrigin: { vertical: 'bottom', horizontal: 'left', },
            transformOrigin: { vertical: 'top', horizontal: 'left', },
            ...props.MenuProps,
            sx: {
                maxHeight: "400px",
                "& .MuiMenuItem-root": { backgroundColor: "white", },
                "& .MuiMenuItem-root.Mui-selected,& .MuiMenuItem-root.Mui-selected:hover": { backgroundColor: "#F0F0F0" },
                ...props.MenuProps?.sx
            }
        }}
        sx={{
            "& fieldset": { borderColor: "borderGray.dark", },
            ...props.sx
        }} />
}

/** variant ="outlined"が必要 */
export const OutlinedGrayButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: theme.palette.text.primary,
    border: "1px solid", borderRadius: "4px", borderColor: "gray",
    "&:hover": { backgroundColor: alpha("#000000", 0.04) }
}))

export const ConfirmButton = styled(Button)<ButtonProps>({
    height: "2.5em",
    display: "flex",
})

export const ConfirmCancelButton = styled(Button)<ButtonProps>({
    height: "2.5em",
    display: "flex",
    color: "black",
    borderRadius: "4px",
    backgroundColor: grey[100],
    "&:hover": { backgroundColor: "#00000020" }
})

export function PrimaryCardButton(props: ButtonProps) {
    return <Button variant="contained" {...props} disableElevation
        sx={{ borderRadius: "8px", height: "2.25em", ...(props.sx) }}></Button>
}

export const GrayCardButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: theme.palette.text.primary,
    borderRadius: "8px",
    height: "2.25em",
    backgroundColor: grey[100],
    "&:hover": { backgroundColor: "#00000020" }
}))

export const DangerRedCardButton = styled(Button)<ButtonProps>(({ theme }) => ({
    color: red[700],
    borderRadius: "8px",
    height: "2.25em",
    backgroundColor: "#FF000010",
    "&:hover": { backgroundColor: "#FF000020" }
}))

export function ContainedGreyButton(props: ButtonProps & { htmlFor?: string }) {
    return <Button variant="contained" {...props} disableElevation
        sx={{ bgcolor: grey[100], color: "text.primary", "&:hover": { bgcolor: grey[300] }, ...(props.sx) }} />
}

export const StatusChip = styled(Chip)<ChipProps>(({ theme }) => ({
    display: "flex", width: "fit-content", height: "1.8em",
    borderRadius: "5px",
    "& .MuiChip-label": { paddingLeft: "8px", paddingRight: "8px" }
}))

export function RoundedRating(props: RatingProps) {
    return <Rating
        {...props}
        icon={props.icon ?? <StarRoundedIcon sx={{ fontSize: "inherit" }} />}
        emptyIcon={props.emptyIcon ?? <StarBorderRoundedIcon sx={{ fontSize: "inherit", ml: "-2px" }} />}
        sx={{ pl: "2px", fontSize: "1.25em", ...props.sx }}
    />
}

export const LineClampTypography = styled(Typography)<TypographyProps>({
    display: "-webkit-box",
    WebkitBoxOrient: "vertical",
    WebkitLineClamp: "2",
    overflow: "hidden",
    overflowWrap: "break-word",
    textOverflow: "ellipsis",
})

const StyledErrorMsgPaper_ = styled(Alert)<AlertProps>({
    padding: "0.5em",
    paddingRight: "0.75em",
    paddingTop: "0.7em",
    paddingBottom: "0.75em",
    paddingLeft: "0.75em",
    "&>.MuiAlert-icon": { padding: 0, marginRight: "0.3em" },
    "&>.MuiAlert-message": { padding: "0" }
})

export function ErrorMsgPaper(props: AlertProps) {
    return <StyledErrorMsgPaper_ {...props} severity={props.severity ?? "error"} sx={{ textAlign: "left", ...props.sx }} />
}
