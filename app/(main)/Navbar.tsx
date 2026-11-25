"use client"
import NLink from "@/components/NLink"
import loginAction from "./loginAction";
import { CustomIconButton } from "@/components/CustomMuiComponents";
import HomeIcon from '@mui/icons-material/Home';
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from '@mui/icons-material/Search';
import Button from "@mui/material/Button";
import Popover from '@mui/material/Popover'
import { useState, MouseEvent, useContext } from "react";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import { User } from "next-auth";

export default function ({ user, objectBaseUrl }: {
  user?: User | null | undefined,
  objectBaseUrl?: string | null | undefined
}) {
  const [MobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenu = (
    <Box sx={{
      display: { xs: (MobileMenuOpen ? "block" : "none"), md: "none" },
      position: "fixed", top: 0, left: 0,
      width: "100%", height: "100%",
      backgroundColor: "rgb(0 0 0 / 0.3)"
    }}
      onClick={e => { if (e.target === e.currentTarget) setMobileMenuOpen(false) }
      }
    >
      <Paper sx={
        {
          width: "100%",
          borderRadius: 0,
          boxShadow: "none"
        }}>
        <Box sx={{ px: "2em", py: "0.5em" }}>
          <SearchBar sx={{ width: "100%", borderRadius: "100em" }} />
        </Box>
      </Paper>
    </Box >
  )

  return (
    <Box component="nav" sx={{
      width: "100%", height: "3.2em", top: "0px", px: "0.5em", position: "sticky", zIndex: 2,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      backgroundColor: "white", borderBottom: "1px solid", borderColor: "borderGray.main"
    }}>
      <CustomIconButton href="/" component={NLink} size="small" sx={{ borderRadius: "0.4em" }} aria-label="ホームボタン">
        <HomeIcon sx={{ color: "primary.dark", }} />
      </CustomIconButton>

      <SearchBar sx={{ display: { xs: "none", md: "flex" } }} />
      <Box sx={{ display: "flex", gap: "0.5em" }}>
        <CustomIconButton size="small" sx={{ borderRadius: "0.4em", display: { md: "none" } }} aria-label="検索ボタン"
          onClick={() => setMobileMenuOpen(true)}>
          <SearchIcon sx={{ color: "primary.dark" }} />
        </CustomIconButton >
        {!user ?
          <form action={loginAction}>
            <Button type="submit" variant="contained" disableElevation sx={{ fontSize: "0.7em" }}>ログイン</Button>
          </form>
          :
          <NLink href={`/mypage`}
            aria-label={`マイページ`}>
            <Box sx={{ display: "flex", alignItems: "center", gap: "5px" }}>
              <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "2.25em", height: "2.25em" }}>
                <Image
                  src={user.image ? objectBaseUrl as string + user.image : "/img/no_profile_pic.jpg"} alt="プロフィール写真" fill loading="eager"
                  style={{ objectFit: 'cover' }}
                  sizes="50px">
                </Image>
              </Box>
              <Box sx={{ maxWidth: "150px", maxHeight: "1lh", overflow: "hidden", wordBreak: "break-all" }}>
                {user.name}
              </Box>
            </Box>
          </NLink>
        }
      </Box>
      {mobileMenu}
    </Box>
  );
}

function SearchBar({ sx }: { sx?: object }) {
  return (
    <Box sx={{
      pl: "1em", width: "400px", height: "2.25em", border: "1px solid", borderColor: "borderGray.main", borderRadius: "0.4em",
      overflow: "hidden", display: "flex", backgroundColor: "#F4F4F4", ...sx
    }}>
      <InputBase placeholder="何をお探しですか" inputProps={{ 'aria-label': '検索' }} sx={{ flexGrow: 1, }} />
      <CustomIconButton sx={{ width: "1.5em", borderRadius: 0, ":hover": { backgroundColor: "transparent" } }}>
        <SearchIcon sx={{ color: "primary.dark", ":hover": { fontSize: "1.2em" } }} />
      </CustomIconButton>
    </Box>
  )
}