'use client'
import { blue, red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles'

declare module "@mui/material/styles" {
    interface Palette {
        borderGray: { main: string, light: string, dark: string };
        priceRed: { main: string };
        linkBlue: { main: string };
        dangerRed: { main: string };
    }
    interface PaletteOptions {
        borderGray: { main: string, light: string, dark: string };
        priceRed: { main: string };
        linkBlue: { main: string };
        dangerRed: { main: string };
    }
}

declare module "@mui/material/Button" {
    interface ButtonPropsColorOverrides {
        borderGray: true;
        priceRed: true;
        linkBlue: true;
        dangerRed: true;
    }
}
const baseTheme = createTheme()
const theme = createTheme({
    palette: {
        primary: {
            main: "#bee805",
            contrastText: "#000000"
        },
        borderGray: {
            main: "#D8D8D8",
            light: "#E8E8E8",
            dark: "#D0D0D0"
        },
        priceRed: {
            main: red[600]
        },
        linkBlue: {
            main: blue[700],
        },
        dangerRed: {
            main: red[400]
        }
    },
    typography: {
        fontFamily: 'var(--font-themeFont)',
    },
    shadows: baseTheme.shadows.map((shadow, index) =>
        index === 8 ? "0px 5px 5px -3px rgba(0,0,0,0.1), 0px 8px 10px 1px rgba(0,0,0,0.07), 0px 3px 14px 2px rgba(0,0,0,0.06)" :
            index === 4 ? "0px 2px 4px -1px rgba(0, 0, 0, 0.1), 0px 4px 5px 0px rgba(0, 0, 0, 0.07), 0px 1px 10px 0px rgba(0, 0, 0, 0.06)" :
                shadow
    ) as any,
})
export const areaHoverGray = "brightness(0.97)"

export default theme
