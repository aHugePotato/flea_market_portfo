'use client'
import { createTheme } from '@mui/material/styles'

declare module "@mui/material/styles" {
    interface Palette {
        borderGray: { main: string };
    }
    interface PaletteOptions {
        borderGray: { main: string };
    }
}

declare module "@mui/material/Button" {
    interface ButtonPropsColorOverrides {
        borderGray: true;
    }
}

const theme = createTheme({
    palette: {
        primary: {
            main: "#bee805",
            contrastText: "#000000"
        },
        borderGray: {
            main: "#D0D0D0"
        }
    },
    typography: {
        fontFamily: 'var(--font-themeFont)',
    },
})

export default theme
