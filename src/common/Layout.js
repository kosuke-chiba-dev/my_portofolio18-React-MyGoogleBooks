import { Outlet } from "react-router-dom"
import Header from "./Header"
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
const Layout = () => {
    return (<>
    <Header/>
    <Outlet/>
    </>)
}
export default Layout