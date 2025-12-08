import { Outlet } from "react-router-dom"
import Header from "./Header"
import Main from "./Main"
import Footer from "./Footer"


const MainLayout = () => {
    return (
        <div id="main-layout">
            <Header />
            <Main>
                {/*main,about*/}
                <Outlet />
            </Main>
            <Footer />
        </div>
    )
}

export default MainLayout