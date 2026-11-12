import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme'
import localFont from 'next/font/local'
import Navbar from "./Navbar";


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
      <body>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <Navbar />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

