import {AppBar, Box, Tooltip, Avatar, Container, IconButton, Menu, MenuItem, Toolbar, ListItemIcon, ListItemText} from "@mui/material"
import {AppLogo} from "./AppLogo"
import {useNavigate} from "react-router-dom"
import {Menu as MenuIcon} from "@mui/icons-material"
import {useEffect, useState} from "react"
import {logout} from "../../service/auth"
import {Logout as LogoutIcon} from "@mui/icons-material"

interface AppNavbarProps {
  setOpen: (open: boolean) => void
}

export const AppNavbar = (props: AppNavbarProps) => {
  const navigate = useNavigate()
  const [pages, setPages] =  useState<any[]>([])

  useEffect(() => {
    const role = localStorage.getItem('role')
    console.log(role)
    if (!role)
      return
    if (role.toUpperCase() === 'ADMIN') {
      setPages([
        {title: 'User Management', path: '/admin/users'},
        {title: 'Product Management', path: '/admin/products'},
      ])
    }
    else {
      setPages([
        {title: 'Products', path: '/user/products'},
        // {title: 'Cart', path: '/cart'},
      ])
    }
  }, [])

  const [anchorElProfile, setAnchorElProfile] = useState<null | HTMLElement>(null)

  const handleOpenProfile = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElProfile(event.currentTarget)
  }

  const handleCloseProfile = () => {
    setAnchorElProfile(null)
  }

  // const handleProfileCLick = () => {
  //   navigate('/profile')
  //   setAnchorElProfile(null)
  // }

  const pageClick = (url: string) => {
    navigate(url)
    props.setOpen(false)
  }

  const openDrawer = () => {
    props.setOpen(true)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <AppBar position="static" component="nav">
      <Toolbar sx={{position: "static"}}>
        <Box sx={{display: {xs: 'flex', sm: 'flex', md: 'none'}, justifyContent: "space-between", width: "100%", mr: 3}}>
          <IconButton onClick={openDrawer} color="inherit">
            <MenuIcon/>
          </IconButton>
          <AppLogo/>
        </Box>
        <Container maxWidth="xl" sx={{display: {xs: 'none', sm: 'none', md: 'flex'}, gap: 5, height: "100%"}}>
          <AppLogo/>
          <Box sx={{display: "flex", gap: 1, alignItems: "center"}}>
            {pages.map((page) => (
              <Box
                key={page.title}
                onClick={() => pageClick(page.path)}
                sx={{
                  px: 3, py: 1.25,
                  borderRadius: 4,
                  cursor: "pointer",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    backgroundColor: "primary.light",
                    color: "secondary.main",
                  },
                }}
              >

                {page.title}
              </Box>
            ))}
          </Box>
          <Box sx={{display: "flex", gap: 5, alignItems: "center", ml: "auto", flexGrow: 0}}>
            {/*<AppToggleTheme/>*/}
            <Tooltip title="Profile" arrow>
              <IconButton onClick={handleOpenProfile} color="inherit" sx={{p: 0}}>
                <Avatar alt="Profile"/>
              </IconButton>
            </Tooltip>
            <Menu
              anchorEl={anchorElProfile}
              open={anchorElProfile !== null}
              onClose={handleCloseProfile}
              sx={{mt: 6}}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
            >
              {/*<MenuItem onClick={handleProfileCLick}>*/}
              {/*  <ListItemIcon>*/}
              {/*    <AccountCircleIcon />*/}
              {/*  </ListItemIcon>*/}
              {/*  <ListItemText>Profile</ListItemText>*/}
              {/*</MenuItem>*/}
              <MenuItem onClick={handleLogout}>
                <ListItemIcon>
                  <LogoutIcon />
                </ListItemIcon>
                <ListItemText>Logout</ListItemText>
              </MenuItem>
            </Menu>
          </Box>
        </Container>
      </Toolbar>
    </AppBar>
  )
}
