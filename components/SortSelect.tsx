"use client"

import SwapVertRoundedIcon from "@mui/icons-material/SwapVertRounded"
import InputAdornment from "@mui/material/InputAdornment"
import MenuItem from "@mui/material/MenuItem"
import type { SelectChangeEvent } from "@mui/material/Select"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { FocusGreyFormControl, GreySelect } from "@/components/CustomMuiComponents"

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
                        <SwapVertRoundedIcon />
                    </InputAdornment>
                }
                sx={sx}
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
