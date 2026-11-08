'use client'
import { createTheme } from '@mui/material/styles'

const theme = createTheme({
    palette: {
        primary: {
            main: "#bee805",
            contrastText: "#000000"
        }
    },
    typography: {
        fontFamily: 'var(--font-mplus1)',
    },
})

export default theme
