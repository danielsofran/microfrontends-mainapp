import {Route, Navigate, createBrowserRouter, createRoutesFromElements} from "react-router-dom"
import {Layout} from "./Layout"
import {Home} from "./pages/Home"
import {Login} from "./pages/auth/Login";
import {SignUp} from "./pages/auth/SignUp";
// import {Profile} from "./pages/auth/Profile";
import {isTokenExpired} from "./service/auth";
import {BuyProducts} from "./pages/BuyProducts.tsx"
import {ProductsPage} from "./pages/ProductsPage.tsx"
import {UsersPage} from "./pages/UsersPage.tsx"

// import { CapitolDetail } from "./pages/Capitol/CapitolDetail"
// import { CapitolViewAll } from "./pages/Capitol/CapitolViewAll"
// import { ReferintaDetail } from "./pages/Referinta/ReferintaDetail"
// import { ReferintaViewAll } from "./pages/Referinta/ReferintaViewAll"

const Redirect = () => {
  const token = localStorage.getItem('accessToken')

  if(!isTokenExpired(token))
    return <Navigate to="/home" replace={true}/>

  return <Navigate to="/login" replace={true}/>
}

export const router = createBrowserRouter(createRoutesFromElements([
  <Route index element={<Redirect />} />,
  <Route path="/login" element={<Login />} />,
  <Route path="/signup" element={<SignUp />} />,
  <Route path="/" element={<Layout />}>
    <Route path="/" element={<Navigate to="/home" replace={true} />} />

    <Route path="/home" element={<Home />} />

    <Route path="user/products" element={<BuyProducts />} />
    <Route path="admin/products" element={<ProductsPage />} />
    <Route path="admin/users" element={<UsersPage />} />
    {/*<Route path="/profile" element={<Profile />} />*/}
    
    {/*<Route path="/capitol">*/}
    {/*  <Route index element={<CapitolViewAll />} />*/}
    {/*  <Route path=":id" element={<CapitolDetail />} />*/}
    {/*  <Route path="add" element={<CapitolDetail />} />*/}
    {/*</Route>*/}
    
    {/*<Route path="/referinta">*/}
    {/*  <Route index element={<ReferintaViewAll />} />*/}
    {/*  <Route path=":id" element={<ReferintaDetail />} />*/}
    {/*  <Route path="add" element={<ReferintaDetail />} />*/}
    {/*</Route>*/}
    
  </Route>
]))