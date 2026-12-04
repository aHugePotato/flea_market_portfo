"use client"

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { grey, red } from "@mui/material/colors";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import action from "./action";
import { OutlinedGrayButton } from "@/components/CustomMuiComponents";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import prefectures from "@/lib/prefectures";
import InputLabel from "@mui/material/InputLabel";
import { useActionState, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import type { Metadata } from "next";
import { address, item } from "@/generated/prisma/client";
import { itemQueryResultType } from "./getItem";

export const metadata: Metadata = {
    title: "購入",
    description: "購入ページ",
}

export default function ({ thisItem, imgUrlBase, addresses }: {
    thisItem: NonNullable<itemQueryResultType>,
    imgUrlBase: string,
    addresses: address[]
}) {
    const [errState, dispatchAction, pending] = useActionState(action, null)
    return (
        <Box component="form" action={dispatchAction} sx={{
            "&>*:not(&>div:first-of-type)": { mt: "30px" }//注入されたinputが一番最初にあるため
        }}>
            {errState && <Paper variant="outlined" sx={{ p: "5px", fontSize: "0.8em", color: red[900], backgroundColor: "#ffdbdb" }}>
                {`不明なエラーが発生しました。`}
            </Paper>}
            <Box sx={{
                border: "1px solid", borderColor: "borderGray.main", borderRadius: "8px", overflow: "hidden", p: "15px",
            }}>
                <Box sx={{
                    display: "grid", gridTemplateColumns: "auto 1fr", gap: "15px", pb: "10px"
                }}>
                    <Box sx={{ position: "relative", borderRadius: "4px", overflow: "hidden", width: "100px", height: "100px" }}>
                        <Image
                            src={thisItem.item_img.length ? imgUrlBase + thisItem.item_img[0].object_id : "/img/no_image.jpg"}
                            alt="アイテム写真" fill loading="eager" style={{ objectFit: 'cover' }}
                            sizes="100px">
                        </Image>
                    </Box>
                    <Box>
                        <Typography sx={{ fontSize: "1.1em" }}>{thisItem.name}</Typography>
                        <Typography sx={{ color: "priceRed.main", mt: "5px", fontSize: "1.2em" }}>￥{thisItem.price}</Typography>
                        <Typography sx={{ mt: "5px", fontSize: "0.9em" }}>送料無料</Typography>
                    </Box>
                </Box>
                <Box sx={{ mt: "25px", display: "flex", gap: "10px", alignItems: "center" }}>
                    <Typography>合計：</Typography>
                    <Typography sx={{ color: "priceRed.main", fontSize: "1.2em" }}>￥{thisItem.price}</Typography>
                </Box>
            </Box>
            <Box>
                <Typography component="label">住所</Typography>
                {addresses.length ? <FormControl sx={{
                    mt: "5px", display: "flex", width: "fit-content", minWidth: "200px", maxWidth: "100%",
                    "& .MuiInputBase-root": { height: "2.75em" },
                    overflow: "hidden",borderColor:"borderGrey.main",
                    "& .MuiInputBase-root.Mui-focused .MuiOutlinedInput-notchedOutline,& .MuiInputBase-root:hover .MuiOutlinedInput-notchedOutline": { border: "1px solid", borderColor: "borderGray.main" }
                }}>
                    <Select id="fff" MenuProps={{
                        sx: {
                            maxHeight: "300px",
                            "& .MuiMenuItem-root": { backgroundColor: "white", },
                            "& .MuiMenuItem-root.Mui-selected,& .MuiMenuItem-root.Mui-selected:hover": { backgroundColor: "#F0F0F0" },
                        }
                    }}
                        defaultValue={addresses[0].id} name="address"
                    >
                        {addresses.map(a => <MenuItem key={a.id} value={a.id}>
                            <Typography component="span" sx={{ overflow: "hidden", }}>
                                {a.address_name}
                            </Typography>
                        </MenuItem>)}
                    </Select>
                </FormControl> : null}
                <Typography component="label" htmlFor="mypage/address/add-address_name">住所</Typography>
                <TextField name="address_name" variant="standard" required
                    placeholder="住所1"
                    slotProps={{ htmlInput: { minLength: 1, maxLength: 64, } }}
                    id="mypage/address/add-address_name" sx={{
                        mt: "10px", width: "100%", "&:has(:user-invalid) .MuiInputBase-root::after": {
                            borderBottomColor: "error.light"
                        }
                    }} />
            </Box>
            <Button type="submit" variant="contained" disableElevation disabled={pending} sx={{
                "&.MuiButtonBase-root": { display: "flex", width: "100%", maxWidth: "300px", mx: "auto", mt: "50px", mb: "80px" }
            }}>
                購入を確定する</Button>
        </Box>
    )
}