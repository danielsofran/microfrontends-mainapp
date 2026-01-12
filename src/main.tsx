import React from 'react'
import ReactDOM from 'react-dom/client'
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material"
import {RouterProvider} from "react-router-dom"
import {router} from "./router"
import {theme} from "./theme"

const Root = () => {
  // const themeMode = useAppSelector(themeModeSelector)
  //
  // @ts-ignore
  const currentTheme = createTheme({
    ...theme,
  })
  //   palette: {
  //     ...theme.palette,
  //     mode: themeMode === 'dark' ? 'dark' : 'light'
  //   }
  // })

  return (
    <ThemeProvider theme={currentTheme}>
      <CssBaseline />
      <RouterProvider router={router}/>
    </ThemeProvider>
  )
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>,
)
