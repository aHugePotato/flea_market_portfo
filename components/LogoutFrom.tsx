"use client"

import type { ReactNode } from "react"
import logoutAction from "@/lib/logoutAction"
import Box from "@mui/material/Box"

export default function LogoutFrom({ children, sx }: { children: ReactNode, sx?: object }) {
  return (
    <Box component="form"
      action={async () => {
        await logoutAction()
        window.location.assign(new URL("/", window.location.origin).href)
      }}
      sx={{ width: "100%", ...sx}}
    >
      {children}
    </Box>
  )
}
