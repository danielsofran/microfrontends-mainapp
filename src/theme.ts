import type {ThemeOptions} from "@mui/material/styles"

declare module '@mui/material/styles' {
  interface Palette {
    gray: Palette['secondary']
  }

  interface PaletteOptions {
    gray?: PaletteOptions['secondary']
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    gray: true
  }
}

export const theme: ThemeOptions = {
  palette: {
    primary: {
      main: "rgba(183, 35, 207, 0.85)",
    },
    secondary: {
      main: "rgba(72, 234, 234, 0.68)",
    },
    gray: {
      main: "rgb(128, 128, 128)"
    },
    text: {

    }
  },
  typography: {
    fontFamily: "Roboto, sans-serif",
    fontSize: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          '&.MuiButton-colorGray': {
            backgroundColor: 'rgb(128, 128, 128)',
            color: '#fff',
            '&:hover': {
              backgroundColor: 'rgba(128, 128, 128, 0.7)',
            },
            '&:active': {
              backgroundColor: 'rgba(128, 128, 128, 0.9)',
            },
          },
        },
      },
    },
  },
}