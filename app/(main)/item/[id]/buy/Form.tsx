"use client"

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import { grey } from "@mui/material/colors";
import FormLabel from "@mui/material/FormLabel";
import Radio from "@mui/material/Radio";
import Typography from "@mui/material/Typography";
import RadioGroup from "@mui/material/RadioGroup";
import action from "./action";
import { ErrorMsgPaper, FocusGreyFormControl, GreySelect, OutlinedFormControlLabel} from "@/components/CustomMuiComponents";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import prefectures from "@/lib/prefectures";
import InputLabel from "@mui/material/InputLabel";
import { useActionState, useEffect, useState } from "react";
import Checkbox from "@mui/material/Checkbox";
import Image from "next/image";
import type { Metadata } from "next";
import { address, item } from "@/generated/prisma/client";
import { itemQueryResultType } from "./getItem";
import FormControl from "@mui/material/FormControl";
import NLink from "@/components/NLink"
import { LineClampTypography } from "@/components/CustomMuiComponents"

export const metadata: Metadata = {
    title: "購入",
    description: "購入ページ",
}

export default function BuyForm({ thisItem, imgUrlBase, addresses, balance }: {
    thisItem: NonNullable<itemQueryResultType>,
    imgUrlBase: string,
    addresses: address[],
    balance: number
}) {
    const [errState, dispatchAction, pending] = useActionState(action, null)
    const orderTotal = thisItem.price + thisItem.shipping_fee
    const [currentAddressId, setCurrentAddressId] = useState<string | null>()
    useEffect(() => { setCurrentAddressId(addresses.length ? addresses[0].id : null) }, [addresses])
    const [currentPayment, setCurrentPayment] = useState<string | null>(null)
    const currentAddress = addresses.find(a => a.id === currentAddressId)
    return (
        <Box component="form" action={dispatchAction} sx={{}}>
            {errState && <ErrorMsgPaper sx={{ mb: "15px" }}>
                {errState.message}
            </ErrorMsgPaper>}
            <Box sx={{
                border: "1px solid", borderColor: "borderGray.dark", borderRadius: "8px", overflow: "hidden",
                p: { xs: "15px", md: "20px" },
            }}>
                <Box sx={{
                    display: "grid", gridTemplateColumns: "auto 1fr", gap: "15px",
                }}>
                    <Box sx={{ position: "relative", borderRadius: "4px", overflow: "hidden", width: "100px", height: "100px" }}>
                        <Image
                            src={thisItem.item_img.length ? imgUrlBase + thisItem.item_img[0].object_id : "/img/no_image.jpg"}
                            alt="アイテム写真" fill loading="eager" style={{ objectFit: 'cover' }}
                            sizes="100px">
                        </Image>
                    </Box>
                    <Box>
                        <LineClampTypography sx={{ fontSize: { md: "1.1em" }, fontWeight: "600" }}>{thisItem.name}</LineClampTypography>
                        <Typography sx={{ color: "priceRed.main", ml: "-0.15em", mt: "4px", fontSize: "1.1em", fontWeight: "500" }}>
                            ￥{thisItem.price}
                        </Typography>
                    </Box>
                </Box>
                <Typography sx={{ mt: "25px", }}>
                    送料&nbsp;:&nbsp;
                    <Typography component="span" sx={{ fontSize: "1.05em", }}>
                        {thisItem.shipping_fee ? `￥${thisItem.shipping_fee}` : "無料"}
                    </Typography>
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", fontSize: "1.1em" }}>
                    合計&nbsp;:&nbsp;
                    <Typography sx={{ color: "priceRed.main", fontWeight: "600", fontSize: "1.05em" }}>
                        ￥{orderTotal}
                    </Typography>
                </Box>
            </Box>
            <Box sx={{ mt: "45px", px: { md: "15px" } }}>
                <input type="hidden" name="item_id" value={thisItem.id} />
                <Box sx={{}}>
                    <Typography component="label" variant="h6">住所</Typography>
                    {currentAddressId ? <><FocusGreyFormControl sx={{
                        mt: "15px", display: "flex", width: { xs: "100%", sm: "fit-content" }, minWidth: "200px", maxWidth: "100%",
                        "& .MuiInputBase-root": { height: "2.75em" },
                        overflow: "hidden",
                    }}>
                        <GreySelect value={currentAddressId} name="address" onChange={e => setCurrentAddressId(e.target.value)}>
                            {addresses.map(a => <MenuItem key={a.id} value={a.id}>
                                <Typography component="span" sx={{ overflow: "hidden", }}>
                                    {a.address_name}
                                </Typography>
                            </MenuItem>)}
                        </GreySelect>
                    </FocusGreyFormControl>
                        <Box sx={{ mt: "10px" }}>
                            <Typography>{currentAddress!.last_name}&nbsp;{currentAddress!.first_name}&nbsp;&nbsp;{currentAddress!.phone}</Typography>
                            <Typography>〒{Math.floor(currentAddress!.postal_code / 10000)}-{currentAddress!.postal_code % 10000}&#32;&#32;&#32;
                                {currentAddress!.address1}{currentAddress!.address2}{currentAddress!.address3}</Typography>
                        </Box></> : null}
                    <Typography sx={{ mt: currentAddressId ? "5px" : "15px", color: "linkBlue.main", textDecoration: "underline" }}>
                        <NLink href={`/mypage/address/add?callback=${encodeURIComponent(`/item/${thisItem.id}/buy`)}`}>
                            + 新しい住所を登録する</NLink>
                    </Typography>
                </Box>
                <Box sx={{ mt: "30px", }}>
                    <FormControl component="fieldset" sx={{ width: "100%" }}>
                        <Typography component="legend" id={`mypage/wallet/topup-method-label`} variant="h6" sx={{
                            color: "inherit", "&.MuiFormLabel-root.Mui-focused": { color: "inherit" }
                        }}>
                            お支払方法
                        </Typography>
                        <RadioGroup
                            aria-labelledby={`mypage/wallet/topup-method-label`}
                            name="payment_method"
                            sx={{ mt: "15px", gap: "10px" }}
                            value={currentPayment}
                            onChange={e => setCurrentPayment(e.target.value)}
                        >
                            <OutlinedFormControlLabel value="balance" control={<Radio />} disabled={orderTotal > balance} label={
                                <Box>
                                    <Typography sx={{ fontSize: "1.1em" }}>残高</Typography>
                                    <Box sx={{ display: "flex", columnGap: "15px", flexWrap: "wrap" }}>
                                        <Typography sx={{ fontSize: "0.9em" }}>使える残高：&#32;￥{balance}</Typography>
                                        {orderTotal > balance && <Typography sx={{ fontSize: "0.9em", color: "error.main" }}>残高が足りません</Typography>}
                                    </Box>
                                    <Typography sx={{ fontSize: "0.9em", color: "linkBlue.main", textDecoration: "underline" }}>
                                        <NLink href={`/mypage/wallet/topup?callback=${encodeURIComponent(`/item/${thisItem.id}/buy`)}`}>
                                            + チャージする</NLink>
                                    </Typography>
                                </Box>
                            } />
                            <OutlinedFormControlLabel value="credit_card" control={<Radio />} label={
                                <Typography sx={{ fontSize: "1.1em" }}>クレジットカード</Typography>
                            } />
                        </RadioGroup>
                    </FormControl>
                </Box>
                <Button type="submit" variant="contained" disableElevation disabled={!(currentAddressId && currentPayment) || pending} sx={{
                    "&:not(.increase_spec):not(.increase_spec):not(.increase_spec)":
                        { display: "flex", width: "100%", maxWidth: "400px", mx: "auto", mt: "60px", mb: "80px" }
                }}>
                    購入を確定する</Button>
            </Box>
        </Box >
    )
}
