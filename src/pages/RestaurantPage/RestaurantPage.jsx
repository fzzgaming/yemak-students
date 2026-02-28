import { data, useParams } from "react-router"
import "./RestaurantPage.scss"
import { useEffect, useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { getRestaurantQueryFn, getProductsByRestaurantQueryFn } from "../../services/queries/queries"
import NotFound from "../NotFound/NotFound"
import LoadingModal from "../../components/LoadingModal/LoadingModal"
import Header from "../../components/Header/Header"
import Footer from "../../components/Footer/Footer"
import Aos from "aos"
import "aos/dist/aos.css"
import ProductModal from "../../components/ProductModal/ProductModal"
import toast from "react-hot-toast"
export default function RestaurantPage() {
    let Titles = ["Coca-cola", "Pepsi", "Pitsa", "Lavash"]
    let Prices = [5000, 10000, 15000, 20000, 25000];
    const { id } = useParams()
    const [activeIds, setActiveIds] = useState(null)
    const [isActive, setIsActive] = useState(null)
    const [selectedCard, setSelectedCard] = useState(null)
    const randomPrice = Prices[Math.floor(Math.random() * Prices.length)]
    const randomPrice2 = Prices[Math.floor(Math.random() * Prices.length)]
    const randomTitle = Titles[Math.floor(Math.random() * Titles.length)]
    const randomTitle2 = Titles[Math.floor(Math.random() * Titles.length)]
    const handleClick = (id) => {
        setActiveIds(id)
    }
    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: false,
        })
    }, [])
    const { data: restaurant = {}, isLoading: loading1, isError: error1 } = useQuery({
        queryKey: ["restaurant", id],
        queryFn: () => getRestaurantQueryFn(id),
    })
    useEffect(() => {
        document.title = restaurant.name
    })
    const { data: products = [], isLoading: loading2, isError: error2 } = useQuery({
        queryKey: ["products", id],
        queryFn: () => getProductsByRestaurantQueryFn(id),
    })
    console.log(products)
    const UploadToast = () => {
        toast.success("Restorant yuklandi !")
    }
    useEffect(() => {
        if (products?.length > 0) {
            setIsActive(products[0]?.id)
        }
    }, [products])
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])
    const isModal = selectedCard !== null
    useEffect(() => {
        if (isModal) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }
    }, [isModal])
    return (
        <>
            {(loading1 || loading2) && <LoadingModal isLoading={loading1 || loading2} />}
            {!(error1 || error2) ? (
                <div className="restaurantPage">
                    <Header />
                    <main>
                        <div className="title">
                            Asosiy sahifa
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.5 5.25L10.5 9L7.5 12.75" stroke="#28303F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            Restoranlar
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M7.5 5.25L10.5 9L7.5 12.75" stroke="#28303F" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                            </svg>
                            <span style={{ color: "#B0B7BA" }}>{restaurant?.name}</span>
                        </div>
                        <div className="mainThing" style={{
                            backgroundImage: `url(${restaurant?.image})`
                        }}>
                            <div className="about">
                                <div className="name">{restaurant?.name}</div>
                                <div className="worktime"><span>Ish Vaqti : </span>({restaurant?.work_time?.from || "9:00 "} - {restaurant?.work_time?.to})</div>
                                <div className="baholar">
                                    <div className="baho">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <g clip-path="url(#clip0_8020_2287)">
                                                <path d="M9.99989 14.7917L4.85656 17.4958L5.83906 11.7683L1.67822 7.71251L7.42822 6.87751L9.99989 1.66667L12.5716 6.87751L18.3216 7.71251L14.1607 11.7683L15.1432 17.4958L9.99989 14.7917Z" fill="#EDC843" stroke="#EDC843" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            </g>
                                            <defs>
                                                <clipPath id="clip0_8020_2287">
                                                    <rect width="20" height="20" fill="white" />
                                                </clipPath>
                                            </defs>
                                        </svg>
                                        <div className="text">
                                            <div className="num">4.5</div>
                                            <div className="value">100+</div>
                                        </div>
                                    </div>
                                    <div className="baho">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M11.6667 15.8333V5.83333M11.6667 15.8333H13.3334M11.6667 15.8333H7.50008M11.6667 5.83333C11.6667 3.99238 10.1744 2.5 8.33342 2.5H5.00008C3.15913 2.5 1.66675 3.99238 1.66675 5.83333V12.5C1.66675 14.0544 2.73064 15.3602 4.16995 15.7291M11.6667 5.83333H14.341C14.7644 5.83333 15.172 5.9945 15.4809 6.2841L17.8067 8.46449C18.1427 8.77957 18.3334 9.2197 18.3334 9.68039V14.1667C18.3334 15.0871 17.5872 15.8333 16.6667 15.8333M16.6667 15.8333C16.6667 16.7538 15.9206 17.5 15.0001 17.5C14.0796 17.5 13.3334 16.7538 13.3334 15.8333M16.6667 15.8333C16.6667 14.9129 15.9206 14.1667 15.0001 14.1667C14.0796 14.1667 13.3334 14.9129 13.3334 15.8333M7.50008 15.8333C7.50008 16.7538 6.75389 17.5 5.83341 17.5C4.91294 17.5 4.16675 16.7538 4.16675 15.8333C4.16675 15.7983 4.16783 15.7636 4.16995 15.7291M7.50008 15.8333C7.50008 14.9129 6.75389 14.1667 5.83341 14.1667C4.94793 14.1667 4.22373 14.8572 4.16995 15.7291" stroke="white" stroke-width="1.6" />
                                            <path d="M8.33341 6.66667L6.66675 6.66667" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M8.33333 10L5 10" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                        <div className="text">
                                            <div className="num">20-30</div>
                                            <div className="value">daqiqa</div>
                                        </div>
                                    </div>
                                    <div className="baho">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect x="1.66675" y="3.33333" width="16.6667" height="13.3333" rx="2" stroke="white" stroke-width="1.6" />
                                            <circle cx="1.66667" cy="1.66667" r="1.66667" transform="matrix(1 0 0 -1 8.33325 11.6667)" stroke="white" stroke-width="1.5" />
                                            <circle cx="0.833333" cy="0.833333" r="0.833333" transform="matrix(1 0 0 -1 14.1667 10.8333)" fill="white" />
                                            <ellipse cx="0.833333" cy="0.833333" rx="0.833333" ry="0.833333" transform="matrix(1 0 0 -1 4.16675 10.8333)" fill="white" />
                                        </svg>
                                        <div className="text">
                                            <div className="num">10 000</div>
                                            <div className="value">UZS</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="others">
                                <button className="upload" onClick={UploadToast}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 17V19C4 20.1046 4.89543 21 6 21H18C19.1046 21 20 20.1046 20 19V17" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M7 9L12 4L17 9" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                        <path d="M12 4V16" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </button>
                                <div className="worktime"><span>Ish Vaqti : </span>({restaurant?.work_time?.from || "9:00 "} - {restaurant?.work_time?.to})</div>
                            </div>
                        </div>
                        <div className="products">
                            <ul className="categories">
                                {products && products.length > 0 ? (
                                    products.map(item => (
                                        <li
                                            onClick={() => setIsActive(item.id)}
                                            className={isActive === item.id ? "active" : ""}
                                            key={item.id}
                                        >
                                            {item.title}
                                        </li>
                                    ))
                                ) : (
                                    <>
                                        <li onClick={() => handleClick("suv1")} className={activeIds === "suv1" ? "active" : ""}>Напитки</li>
                                        <li onClick={() => handleClick("suv2")} className={activeIds === "suv2" ? "active" : ""}>Основные блюда</li>
                                        <li onClick={() => handleClick("suv3")} className={activeIds === "suv3" ? "active" : ""}>пицца</li>
                                    </>
                                )}

                            </ul>
                            <div className="all">
                                <div className="cardname">
                                    {products && products.length > 0
                                        ? products.find(item => item.id === isActive)?.title
                                        : activeIds === "suv1"
                                            ? "Напитки"
                                            : activeIds === "suv2"
                                                ? "Основные блюда"
                                                : activeIds === "suv3"
                                                    ? "пицца"
                                                    : "Напитки"
                                    }
                                </div>

                                <div className="cards">
                                    {products && products.length > 0 ? (products?.find(item => item?.id === isActive)?.products?.map(card => (
                                        <div onClick={() => card.is_available && setSelectedCard(card)} data-aos="fade-up" className="card" key={card?.id}>
                                            <div className="image">
                                                <img
                                                    src={card?.photo}
                                                    alt=""
                                                    onError={(e) => {
                                                        e.target.style.display = 'none'
                                                        e.target.nextElementSibling.style.display = 'block'
                                                    }} />
                                                <p style={{ display: 'none', width: "167px", height: "179px", textAlign: "center", paddingTop: "59px" }}>Kechirasiz, mahsulot rasmi yo'q</p>
                                                {!card?.is_available && (
                                                    <div className="isAvailable">Mavjud emas</div>
                                                )}
                                            </div>
                                            <div className="about">
                                                <div className="name">{card?.name}</div>
                                                <div className="price">{card?.price} UZS</div>
                                            </div>
                                        </div>
                                    ))) : (
                                        <>
                                            <div data-aos="fade-up" className="card">
                                                <div className="image">
                                                    <img
                                                        src="/img/card.jpeg"
                                                        alt=""
                                                        onError={(e) => {
                                                            e.target.style.display = 'none'
                                                            e.target.nextElementSibling.style.display = 'block'
                                                        }} />
                                                    <p style={{ display: 'none', width: "167px", height: "179px", textAlign: "center", paddingTop: "59px" }}>Kechirasiz, mahsulot rasmi yo'q</p>
                                                </div>
                                                <div className="about">
                                                    <div className="name">{randomTitle}</div>
                                                    <div className="price">{randomPrice} UZS</div>
                                                </div>
                                            </div>
                                            <div data-aos="fade-up" className="card">
                                                <div className="image">
                                                    <img
                                                        src="/img/card.jpeg"
                                                        alt=""
                                                        onError={(e) => {
                                                            e.target.style.display = 'none'
                                                            e.target.nextElementSibling.style.display = 'block'
                                                        }} />
                                                    <p style={{ display: 'none', width: "167px", height: "179px", textAlign: "center", paddingTop: "59px" }}>Kechirasiz, mahsulot rasmi yo'q</p>
                                                </div>
                                                <div className="about">
                                                    <div className="name">{randomTitle2}</div>
                                                    <div className="price">{randomPrice2} UZS</div>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>
                    </main>
                    <Footer />
                </div>
            ) : (
                <NotFound />
            )}
            {selectedCard !== null && <ProductModal selectedCard={selectedCard} setSelectedCard={setSelectedCard} />}
        </>
    )
}