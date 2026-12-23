"use client"

import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded"
import InputAdornment from "@mui/material/InputAdornment"
import MenuItem from "@mui/material/MenuItem"
import type { SelectChangeEvent } from "@mui/material/Select"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { FocusGreyFormControl, GreySelect } from "@/components/CustomMuiComponents"
import SortIcon from '@mui/icons-material/Sort';
export type SortSelectOption = {
    value: string
    text: string
}

export default function SortSelect({
    value,
    options,
    sx,
}: {
    value: string
    options: SortSelectOption[]
    sx?: object
}) {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const handleChange = (event: SelectChangeEvent<string>) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set("sort", event.target.value)
        params.delete("page")
        router.push(`${pathname}?${params.toString()}`)
    }

    return (
        <FocusGreyFormControl>
            <GreySelect<string>
                value={value}
                onChange={handleChange}
                size="small"
                startAdornment={
                    <InputAdornment position="start">
                        <SortIcon sx={{ color: "grey", position: "relative", pointerEvents: "none", ml: "0.25em" }} />
                    </InputAdornment>
                }
                sx={{
                    "& fieldset": { borderColor: "borderGray.main", },
                    width: "fit-content", height: "2em", px: 0,
                    "&>.MuiSelect-select:not(#specificityUp)": { pr: "0.5em", pl: "2.5em", ml: "-2.5em" },
                    "&>.MuiSelect-icon": { display: "none" }, ...sx
                }}
            >
                {options.map((option) => (
                    <MenuItem value={option.value} key={option.value}>
                        {option.text}
                    </MenuItem>
                ))}
            </GreySelect>
        </FocusGreyFormControl>
    )
}
