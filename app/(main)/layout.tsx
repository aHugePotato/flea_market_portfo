import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import theme from '@/theme'
import Navbar from "./Navbar";
import Box from "@mui/material/Box";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <Box sx={{
      margin: 0,
      minHeight:"100vh",
      display: "grid",
      gridTemplateRows: "auto 1fr auto",
    }}>
      <Navbar />
      {children}
      <Box component="footer" sx={{ backgroundColor: "#F4F4F4", minHeight: "100px" }}></Box>
    </Box>
  );
}

