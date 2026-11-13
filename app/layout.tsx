import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme'
import localFont from 'next/font/local'
import Navbar from "./Navbar";
import Box from "@mui/material/Box";

const themeFont = localFont({
  src: "../fonts/NotoSansJP-VariableFont_wght.ttf",
  variable: '--font-themeFont',
})

export const metadata: Metadata = {
  title: "フリマ",
  description: "フリマサイト",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${themeFont.className} ${themeFont.variable} `}>
      <body style={{
        minHeight: "100vh",
        margin: 0,
        display: "grid",
        gridTemplateRows: "auto 1fr auto",
      }}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <Navbar />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
        <Box component="footer" sx={{ backgroundColor: "#F4F4F4", minHeight: "100px" }}></Box>
      </body>
    </html>
  );
}

