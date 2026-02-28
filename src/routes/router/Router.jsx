import { Route, Routes } from "react-router";
import Aos from "aos"
import "aos/dist/aos.css"
import { useEffect } from "react";
import MainPage from "../../pages/MainPage/MainPage";
import RestaurantPage from "../../pages/RestaurantPage/RestaurantPage";
import NotFound from "../../pages/NotFound/NotFound";
import Basket from "../../pages/Basket/Basket";
export default function Router() {
    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: false
        })
        Aos.refresh()
    }, [])
    return(
        <Routes>
            <Route path="/" element={<MainPage/>}/>
            <Route path='/restaurant/:id' element={<RestaurantPage/>} />
            <Route path="/savatcha" element={<Basket />} />
            <Route path="*" element={<NotFound/>} />
        </Routes>
    )
}