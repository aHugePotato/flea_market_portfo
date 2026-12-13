"use client"
import NLink from "@/components/NLink"
import loginAction from "./loginAction";
import { CustomIconButton, LineClampTypography, OutlinedGrayButton } from "@/components/CustomMuiComponents";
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
import ButtonBase from "@mui/material/ButtonBase";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import LogoutFrom from "@/components/LogoutFrom";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Navbar({ user, objectBaseUrl }: {
  user?: User | null | undefined,
  objectBaseUrl?: string | null | undefined
}) {

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [mobileSearchMenuOpen, setmobileSearchMenuOpen] = useState(false)
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(true)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [profileMenuAnchorEl, setProfileMenuAnchorEl] = useState<HTMLElement | null>(null)
  const theme = useTheme()
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"))
  const [keyword, setKeyword] = useState<string>("")
  const [recommendations, setRecommendations] = useState<{ categoryId: string, categoryName: string }[]>([])

  const handleSearch = () => {
    const params = pathname === "/search"
      ? new URLSearchParams(searchParams.toString())
      : new URLSearchParams()

    if (keyword) params.set("keyword", keyword)
    else params.delete("keyword")

    const queryString = params.toString()
    router.push(queryString ? `/search?${queryString}` : "/search")
  }
  const handleSubmit = function (event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    handleSearch()
  }
  const handleSearchChange = async function (event: React.ChangeEvent<HTMLInputElement>) {
    setKeyword(event.target.value)
    try {
      setRecommendations(await (await fetch(`/api/search/recommendation/?keyword=${keyword}`)).json())
    } catch (e) { console.log(e) }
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
      <DestopSearch open={desktopSearchOpen} setOpen={setDesktopSearchOpen} isDesktop={isDesktop}
        handleSubmit={handleSubmit} handleInputChange={handleSearchChange} />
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
            <ButtonBase disableRipple aria-label="マイページ" style={{
              fontSize: "inherit", lineHeight: "inherit",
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
            </ButtonBase>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <NLink
                href={"/mypage/published/add"}
                onClick={() => setProfileMenuOpen(false)}
                style={{}}
              >
                <Button disableElevation type="button" variant="contained" sx={{ height: "2.2rem", px: "0.9em", minWidth: 0 }}>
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
              <ButtonBase
                type="submit"
                sx={{
                  fontSize: "inherit", lineHeight: "inherit", px: "1em",
                  width: "100%", height: "100%", color: "dangerRed.main", justifyContent: "space-between"
                }}
              >
                ログアウト
              </ButtonBase>
            </LogoutFrom>
          </MenuItem>
        </Menu>
      )}
    </Box>
  );
}

function SearchBar({ sx, handleSubmit, handleInputChange }:
  {
    sx?: object, handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void
    handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void
  }
) {

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{
      pl: "1em", height: "2.25em", border: "1px solid", borderColor: "borderGray.main", borderRadius: "0.4em",
      overflow: "hidden", display: "flex", backgroundColor: "#F4F4F4", ...sx
    }}>
      <InputBase name="keyword" autoComplete="off" placeholder="何をお探しですか" inputProps={{ 'aria-label': '検索' }} sx={{ flexGrow: 1, }}
        onChange={handleInputChange} />
      <CustomIconButton type="submit" sx={{ width: "1.5em", borderRadius: 0, ":hover": { backgroundColor: "transparent" } }}>
        <SearchIcon sx={{ color: "primary.dark", ":hover": { fontSize: "1.2em" } }} />
      </CustomIconButton>
    </Box>
  )
}

function DestopSearch({ open, setOpen, isDesktop, handleSubmit, handleInputChange }: {
  open: boolean, setOpen: (value: boolean) => void,
  isDesktop: boolean, handleSubmit: (event: SubmitEvent<HTMLFormElement>) => void
  handleInputChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}) {
  const selfRef = useRef<HTMLDivElement>(null)
  const listener = useCallback(function (e: PointerEvent) {
    if (!selfRef.current || !e.target || !(e.target instanceof Node))
      return
    if (!selfRef.current.contains(e.target))
      setOpen(false)
  }, [setOpen])
  useEffect(() => {
    if (open) window.addEventListener("click", listener, true)
    return () => window.removeEventListener("click", listener, true)
  }, [open, listener])

  return (
    <Box ref={selfRef} sx={{ display: { xs: "none", md: "block" }, }}>
      <SearchBar sx={{ width: "450px" }} handleSubmit={handleSubmit} handleInputChange={handleInputChange} />
      {isDesktop &&
        <Box sx={{ position: "relative" }}>
          <Box sx={{
            position: "absolute", top: 0, left: 0, display: open ? "flex" : "none", width: "100%",
            backgroundColor: "white", borderRadius: "8px", boxShadow: 8
          }}>
            placeholder
          </Box >
        </Box>}
    </Box>
  )
}