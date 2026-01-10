import {Divider, Drawer, List, ListItemButton, ListItemText, Toolbar} from "@mui/material";
import {useNavigate} from "react-router-dom";
import {logout} from "../../service/auth";
import {useEffect, useState} from "react"

interface AppDrawerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export const AppDrawer = (props: AppDrawerProps) => {
  const navigate = useNavigate()
  const [pages, setPages] =  useState<any[]>([])

  useEffect(() => {
    const role = localStorage.getItem('role')
    console.log(role)
    if (!role)
      return
    if (role.toUpperCase() === 'ADMIN') {
      setPages([
        {title: 'Home', path: '/home'},
        {title: 'User Management', path: '/user-management'},
        {title: 'Product Management', path: '/product-management'},
      ])
    }
    else {
      setPages([
        // {title: 'Home', path: '/home'},
        {title: 'Products', path: '/user/products'},
      ])
    }
  }, [])

  const pageClick = (url: string) => {
    navigate(url)
    props.setOpen(false)
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <Drawer
      variant="temporary"
      open={props.open}
      onClose={() => props.setOpen(false)}
      ModalProps={{
        keepMounted: true, // Better open performance on mobile.
      }}
      sx={{
        display: {xs: 'block', sm: 'block', md: 'none'},
        '& .MuiDrawer-paper': {width: "65vw"},
      }}
    >
      <Toolbar />
      <Divider />
      <List>
        {pages.map((page) => (
          <ListItemButton key={page.title}>
            <ListItemText primary={page.title} onClick={() => pageClick(page.path)}/>
          </ListItemButton>
        ))}
      </List>
      <Divider />
      <List>
        {/*<ListItemButton>*/}
        {/*  <ListItemText primary="Profile" onClick={() => pageClick('/profile')}/>*/}
        {/*</ListItemButton>*/}
        <ListItemButton>
          <ListItemText primary="Logout" onClick={handleLogout}/>
        </ListItemButton>
      </List>
      {/*<Divider />*/}
      {/*<Box sx={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: "100%", width: "100%" }}>*/}
      {/*  <List sx={{width: "100%"}}> /!* put this down *!/*/}
      {/*    <ListItemButton sx={{ display: "flex", justifyContent: "center" }}>*/}
      {/*      <AppToggleTheme />*/}
      {/*    </ListItemButton>*/}
      {/*  </List>*/}
      {/*</Box>*/}
    </Drawer>
  )
}
