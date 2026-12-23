import type { Metadata } from "next";
import "./globals.css";
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme'
import localFont from 'next/font/local'

const themeFont = localFont({
  src: "../fonts/NotoSansJP-VariableFont_wght.ttf",
  variable: '--font-themeFont',
})

export const metadata: Metadata = {
  title: {
    template: "%s | フリマ",
    default: "フリマ"
  },
  description: "フリマサイト",
  icons: { icon: "/img/favicon.svg" }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${themeFont.className} ${themeFont.variable} `}>
      <body style={{
        minHeight: "100vh",
      }}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}

