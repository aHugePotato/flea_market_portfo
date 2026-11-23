'use client'
import { red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles'

declare module "@mui/material/styles" {
    interface Palette {
        borderGray: { main: string };
        priceRed: { main: string };
    }
    interface PaletteOptions {
        borderGray: { main: string };
        priceRed: { main: string };
    }
}

declare module "@mui/material/Button" {
    interface ButtonPropsColorOverrides {
        borderGray: true;
        priceRed: true;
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
        },
        priceRed: {
            main: red[600]
        }
    },
    typography: {
        fontFamily: 'var(--font-themeFont)',
    },
})
export const areaHoverGray = "brightness(0.97)"

export default theme
