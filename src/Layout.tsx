import {Outlet} from 'react-router-dom'
import {Box} from "@mui/material"
import {AppNavbar} from "./components/navbar/AppNavbar"
import {AppDrawer} from "./components/navbar/AppDrawer"
import {useEffect, useState} from "react"
import {isTokenExpired} from "./service/auth"
import {logout} from "./service/auth"
import {useNavigate} from "react-router-dom"

export const Layout = () => {
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    const token = localStorage.getItem('accessToken')
    if(isTokenExpired(token)) {

          logout()
          navigate('/login')

    }
  }, [])

  return (
    <Box>
      <AppNavbar setOpen={setDrawerOpen}/>
      <AppDrawer open={drawerOpen} setOpen={setDrawerOpen} />
      <Box p={2}>
        <Outlet/>
      </Box>
    </Box>
  )
}