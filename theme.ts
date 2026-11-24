'use client'
import { blue, red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles'

declare module "@mui/material/styles" {
    interface Palette {
        borderGray: { main: string, light: string };
        priceRed: { main: string };
        linkBlue: { main: string };
    }
    interface PaletteOptions {
        borderGray: { main: string, light: string };
        priceRed: { main: string };
        linkBlue: { main: string };
    }
}

declare module "@mui/material/Button" {
    interface ButtonPropsColorOverrides {
        borderGray: true;
        priceRed: true;
        linkBlue: true;
    }
}

const theme = createTheme({
    palette: {
        primary: {
            main: "#bee805",
            contrastText: "#000000"
        },
        borderGray: {
            main: "#D0D0D0",
            light: "#E0E0E0"
        },
        priceRed: {
            main: red[600]
        },
        linkBlue: {
            main: blue[700]
        }
    },
    typography: {
        fontFamily: 'var(--font-themeFont)',
    },
})
export const areaHoverGray = "brightness(0.97)"

export default theme
