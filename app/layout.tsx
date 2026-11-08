import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme'
import localFont from 'next/font/local'
import AppBar from "@mui/material/AppBar"
import Toolbar from "@mui/material/Toolbar";
import Link from '@mui/material/Link'
import nLink from "@/components/nLink"
import IconButton from "@mui/material/IconButton";
import HomeIcon from '@mui/icons-material/Home';

const mPlus1Font = localFont({
  src: "../fonts/MPLUS1-VariableFont_wght.ttf",
  variable: '--font-mplus1',
})

export const metadata: Metadata = {
  title: "フリマ",
  description: "フリマサイト",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${mPlus1Font.className} ${mPlus1Font.variable} `}>
      <body>
        <CssBaseline />
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>

            <AppBar>
              <Toolbar>
                <IconButton href="/" component={nLink}>
                  <HomeIcon />
                </IconButton>
              </Toolbar>
            </AppBar>

            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
