"use client"
import NLink from "@/components/NLink"
import loginAction from "./loginAction";
import { CustomIconButton, LineClampTypography, NothingButtonBase, OutlinedGrayButton } from "@/components/CustomMuiComponents";
import HomeIcon from '@mui/icons-material/Home';
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from '@mui/icons-material/Search';
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import CloseIcon from '@mui/icons-material/Close';
import React, { useCallback, useEffect, useRef, useState, type MouseEvent, type SubmitEvent } from "react";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import { User } from "next-auth";
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Divider from "@mui/material/Divider";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import LogoutFrom from "@/components/LogoutFrom";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from 'use-debounce'

interface recommendation { category?: { id: string, name: string } }

export default function Navbar({ user, objectBaseUrl }: {
  user?: User | null | undefined,
  objectBaseUrl?: string | null | undefined
}) {

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [mobileSearchMenuOpen, setmobileSearchMenuOpen] = useState(false)
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [profileMenuAnchorEl, setProfileMenuAnchorEl] = useState<HTMLElement | null>(null)
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"))
  const [keyword, setKeyword] = useState<string>(searchParams.get("keyword") ?? "")
  const [recommendations, setRecommendations] = useState<recommendation[]>([])

  const handleSearch = (recomIndex?: number) => {
    let params = pathname === "/search"
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams()

    if (keyword) params.set("keyword", keyword.trim())
    else params.delete("keyword")
    if (typeof recomIndex == "number") {
      if (recommendations[recomIndex]?.category)
        params = new URLSearchParams(), params.set("category", recommendations[recomIndex].category.id)
    }

    const queryString = params.toString()
    router.push(queryString ? `/search?${queryString}` : "/search")
  }
  const handleSubmit = function (event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    handleSearch()
  }
  const fetchRecom = useDebouncedCallback(async () => {
    try {
      setRecommendations((await (await fetch(`/api/search/recommendation/?keyword=${keyword.trim()}`)).json()).results)
    } catch (e) { console.log(e) }
  }, 300)
  const handleSearchChange = async function (event: React.ChangeEvent<HTMLInputElement>) {
    setKeyword(event.target.value)
    fetchRecom()
  }

  const profileImage = user?.image
    ? (objectBaseUrl as string) + user.image
    : "/img/no_profile_pic.jpg"
  //         <SearchBar sx={{ width: "100%", borderRadius: "100em" }} />
  const mobileSearchMenu = !isDesktop && (
    <Box sx={{
      display: { xs: (mobileSearchMenuOpen ? "block" : "none"), md: "none" },
      position: "fixed", top: 0, left: 0,
      width: "100%", height: "100%",
      backgroundColor: "rgb(0 0 0 / 0.3)"
    }}
      onClick={e => { if (e.target === e.currentTarget) setmobileSearchMenuOpen(false) }
      }
    >
      <Paper sx={
        {
          width: "100%",
          borderRadius: 0,
          boxShadow: "none"
        }}>
        <Box sx={{ px: "2em", py: "0.5em" }}>
        </Box>
      </Paper>
    </Box >
  )
  const profileMenu = user && !isDesktop && (
    <SwipeableDrawer
      anchor="right"
      open={profileMenuOpen}
      onOpen={() => setProfileMenuOpen(true)}
      disableSwipeToOpen
      onClose={() => setProfileMenuOpen(false)}
      slotProps={{ paper: { sx: { width: "min(calc(100vw - 40px), 265px)", } } }}
    >
      <Box sx={{ display: "flex", alignItems: "center", gap: "12px", p: "20px", pb: "20px" }}>
        <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "50px", height: "50px", flexShrink: 0 }}>
          <Image src={profileImage} alt="プロフィール写真" fill style={{ objectFit: "cover" }} sizes="56px" />
        </Box>
        <LineClampTypography sx={{ WebkitLineClamp: 1, wordBreak: "break-all" }}>{user.name}</LineClampTypography>
      </Box>
      <Divider />
      <Box component="nav" aria-label="プロフィールメニュー" sx={{ p: "20px", pt: "10px", display: "grid", gap: "4px" }}>
        {[
          { href: "/mypage", label: "マイページ" },
          { href: "/mypage/favorite", label: "お気に入り" },
        ].map(({ href, label }) => (
          <NLink
            key={href}
            href={href}
            onClick={() => setProfileMenuOpen(false)}
            style={{}}
          >
            <Box sx={{
              px: "10px", py: "10px", display: "flex", justifyContent: "space-between", alignItems: "center",
              borderRadius: "4px", "&:hover": { backgroundColor: "#F4F4F4" }
            }}>
              {label}
            </Box>
          </NLink>
        ))}
        <NLink
          href={"/mypage/published/add"}
          onClick={() => setProfileMenuOpen(false)}
          style={{}}
        >
          <Button disableElevation type="button" variant="contained" fullWidth sx={{ mt: "25px" }}>
            出品する
          </Button>
        </NLink>
        <LogoutFrom>
          <OutlinedGrayButton type="submit" variant="outlined" fullWidth sx={{ mt: "5px" }}>
            ログアウト
          </OutlinedGrayButton>
        </LogoutFrom>
      </Box>
    </SwipeableDrawer>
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
      <Box component="form" sx={{ display: { xs: "none", md: "block" }, }} onFocus={() => setDesktopSearchOpen(true)}
        onBlur={(e) => { if (e.relatedTarget instanceof HTMLElement) e.relatedTarget.click(); setDesktopSearchOpen(false) }}
        onSubmit={handleSubmit} >
        <SearchBar sx={{ width: "450px" }} keyword={keyword} onInputChange={(handleSearchChange)} />
        {isDesktop &&
          <Box sx={{ position: "relative" }}>
            <Box sx={{
              position: "absolute", top: 0, left: 0, display: desktopSearchOpen && keyword !== "" ? "flex" : "none", width: "100%",
              backgroundColor: "white", borderRadius: "8px", boxShadow: 8
            }}>
              <RecomList keyword={keyword} recommendations={recommendations} onClick={(index) => handleSearch(index)} />
            </Box >
          </Box>}
      </Box>
      <Box sx={{ display: "flex", gap: "0.5em" }}>
        <CustomIconButton size="small" sx={{ borderRadius: "0.4em", display: { md: "none" } }} aria-label="検索ボタン"
          onClick={() => setmobileSearchMenuOpen(true)}>
          <SearchIcon sx={{ color: "primary.dark" }} />
        </CustomIconButton >
        {!user ?
          <form action={loginAction}>
            <Button type="submit" variant="contained" disableElevation sx={{ fontSize: "0.7em" }}>ログイン</Button>
          </form>
          :
          <Box sx={{ display: "flex", gap: "15px", alignItems: "center" }}>
            <NothingButtonBase disableRipple aria-label="マイページ" style={{
              display: "flex", alignItems: "center", gap: "5px"
            }}
              aria-haspopup={isDesktop ? "menu" : "dialog"}
              aria-expanded={isDesktop ? Boolean(profileMenuAnchorEl) : profileMenuOpen}
              onClick={(event: MouseEvent<HTMLButtonElement>) => {
                if (isDesktop) setProfileMenuAnchorEl(event.currentTarget)
                else setProfileMenuOpen(true)
              }}>
              <Box sx={{ position: "relative", borderRadius: "50%", overflow: "hidden", width: "2.25em", height: "2.25em" }}>
                <Image
                  src={profileImage} alt="プロフィール写真" fill loading="eager"
                  style={{ objectFit: 'cover' }}
                  sizes="50px">
                </Image>
              </Box>
              <LineClampTypography sx={{ display: { xs: "none", md: "-webkit-box" }, maxWidth: "150px", WebkitLineClamp: 1 }}>
                {user.name}
              </LineClampTypography>
            </NothingButtonBase>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <NLink
                href={"/mypage/published/add"}
                onClick={() => setProfileMenuOpen(false)}
                style={{}}
              >
                <Button disableElevation type="button" variant="contained" sx={{ height: "2.2rem", px: "0.9em", }}>
                  出品
                </Button>
              </NLink>
            </Box>
          </Box>
        }
      </Box>
      {mobileSearchMenu}
      {profileMenu}
      {user && isDesktop && (
        <Menu
          anchorEl={profileMenuAnchorEl}
          open={Boolean(profileMenuAnchorEl)}
          onClose={() => setProfileMenuAnchorEl(null)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          transformOrigin={{ vertical: "top", horizontal: "right" }}
          slotProps={{
            paper: {
              sx: {
                width: "260px", mt: "8px", borderRadius: "8px",
                "&>ul": { p: 0 },
                "&>ul>*:not(hr)": { height: "45px", p: 0, px: "1em", m: 0 },
                "&>ul>hr:not(.specificityup)": { m: 0 }
              }
            }
          }}
        >
          <MenuItem component={NLink} href="/mypage" onClick={() => setProfileMenuAnchorEl(null)}>
            マイページ
            <ChevronRightIcon sx={{ ml: "auto", color: "text.secondary" }} />
          </MenuItem>
          <Divider />
          <MenuItem component={NLink} href="/mypage/favorite" onClick={() => setProfileMenuAnchorEl(null)}>
            お気に入り
            <ChevronRightIcon sx={{ ml: "auto", color: "text.secondary" }} />
          </MenuItem>
          <Divider />
          <MenuItem sx={{ "&:not(.specificityup)": { px: 0 } }}>
            <LogoutFrom sx={{ height: "100%" }}>
              <NothingButtonBase
                type="submit"
                sx={{
                  px: "1em",
                  width: "100%", height: "100%", color: "dangerRed.main", justifyContent: "space-between"
                }}
              >
                ログアウト
              </NothingButtonBase>
            </LogoutFrom>
          </MenuItem>
        </Menu>
      )}
    </Box>
  );
}

function SearchBar({ sx, onInputChange, keyword }:
  {
    sx?: object, keyword: string,
    onInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  }
) {

  return (
    <Box sx={{
      pl: "1em", height: "2.25em", border: "1px solid", borderColor: "borderGray.main", borderRadius: "0.4em",
      overflow: "hidden", display: "flex", backgroundColor: "#F4F4F4",
      "&:has(input:not(:placeholder-shown))": { backgroundColor: "#F8F8F8" }, ...sx
    }}>
      <InputBase name="keyword" autoComplete="off" placeholder="何をお探しですか" inputProps={{ 'aria-label': '検索' }} sx={{ flexGrow: 1, }}
        value={keyword} onChange={onInputChange} />
      <CustomIconButton type="submit" sx={{ width: "1.5em", borderRadius: 0, ":hover": { backgroundColor: "transparent" } }}>
        <SearchIcon sx={{ color: "primary.dark", ":hover": { fontSize: "1.2em" } }} />
      </CustomIconButton>
    </Box>
  )
}

function RecomList({ keyword, recommendations, onClick }: {
  keyword: string, recommendations: recommendation[]
  onClick: (recomIndex?: number) => void
}) {
  return (
    <Box component="ul" sx={{
      listStyle: "none", m: 0, p: 0, width: "100%", py: "4px",
      "&>li": { width: "100%" },
      "&>li>button": {
        display: "flex", alignItems: "center", justifyContent: "start", gap: "5px", height: "40px", px: "0.5em",
        "&:hover": { backgroundColor: "#F4F4F4" }
      }
    }}>
      <Box component="li">
        <NothingButtonBase disableRipple onClick={() => onClick()}
          sx={{ width: "100%" }}>
          <SearchIcon sx={{ fontSize: "1.25em", color: "grey" }} /><Box>{keyword}</Box>
        </NothingButtonBase>
      </Box>
      {recommendations.map((val, index) =>
        <Box component="li" key={index}>
          {val.category ?
            <NothingButtonBase disableRipple onClick={() => onClick(index)}
              sx={{ width: "100%" }}>
              <SearchIcon sx={{ fontSize: "1.25em", color: "grey" }} /><Box>カテゴリー : {val.category.name}</Box>
            </NothingButtonBase>
            : null}
        </Box>)}
    </Box>
  )
}