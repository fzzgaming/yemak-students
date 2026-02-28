import Footer from "../../components/Footer/Footer"
import Header from "../../components/Header/Header"
import "./MainPage.scss"
import { getAllRestaurantsQueryFn } from "../../services/queries/queries"
import { useQuery } from "@tanstack/react-query"
import { NavLink } from "react-router"
import Aos from "aos"
import "aos/dist/aos.css"
import { useEffect, useState } from "react"
import RestaurantSkeleton from "../../components/RestaurantSkeleton/RestaurantSkeleton"
export default function MainPage() {
    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: false,
        })
    }, [])

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    const { data, isLoading, } = useQuery({
        queryKey: ["restaurants"],
        queryFn: getAllRestaurantsQueryFn,
    })
    const restaurants = data?.data?.data?.restaurants || []
    console.log(restaurants);
    const [showRestaurants, setShowRestaurants] = useState(false)
    useEffect(() => {
        if (!isLoading) {
            const timer = setTimeout(() => {
                setShowRestaurants(true)
            }, 1500)
            return () => clearTimeout(timer)
        } else {
            setShowRestaurants(false)
        }
    }, [isLoading])

    return (
        <div className="mainPage">
            <Header />
            <main>
                <div className="title">Restoranlar</div>
                <div className={`restaurants ${restaurants?.length === 0 ? "loading" : ""}`}>
                    {showRestaurants ? restaurants?.map(item => (
                        <NavLink data-aos="fade-up" key={item.id} to={`/restaurant/${item.id}`}>
                            <div className="restaurant cssanimation ca__fx-blurIn">
                                <div className="image">
                                    <img
                                        src={item?.image}
                                        alt="Restoran rasmi"
                                        onError={(e) => {
                                            e.target.style.display = "none"
                                            e.target.nextElementSibling.style.display = 'block'
                                        }}/>
                                    <p style={{ display: 'none' ,width:"344px", height:"179px",textAlign:"center", paddingTop:"99px"}}>Kechirasiz, restorant rasmi yo'q</p>
                                    {!item.is_active && (
                                        <div className="isOpen">
                                            Restoran Yopiq !
                                        </div>
                                    )}
                                </div>
                                <div className="name">{item.name}</div>
                            </div>
                        </NavLink>
                    )) : Array(6).fill().map((_, i) => (
                        <RestaurantSkeleton key={i} />
                    ))}
                </div>
            </main>
            <Footer />
        </div>
    )
}