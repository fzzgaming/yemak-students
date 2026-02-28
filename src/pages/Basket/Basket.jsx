import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import Footer from "../../components/Footer/Footer"
import Header from "../../components/Header/Header"
import "./Basket.scss"
import { clearBasketQueryFn, getProductsInBasketQueryFn } from "../../services/queries/queries"
import LoadingModal from "../../components/LoadingModal/LoadingModal"
import EmptyBasket from "../../components/EmptyBasket/EmptyBasket"
import image from "/img/image.png"
import BasketCard from "../../components/BasketCard/BasketCard"
import Order from "../../components/Order/Order"
export default function Basket() {
    const { data, isLoading } = useQuery({
        queryKey: ["basket"],
        queryFn: () => getProductsInBasketQueryFn(localStorage.getItem("token")),
    })
    const basket = data?.data?.data
    const queryClient = useQueryClient()
    const {mutateAsync} = useMutation({
        mutationKey: ["clearBasket"],
        mutationFn: () => clearBasketQueryFn(localStorage.getItem("token")),
        onSuccess: () => {
            queryClient.invalidateQueries(["basket"])
        }
    })
    if (isLoading) {
        return <LoadingModal isLoading={isLoading} />
    }
    return (
        <div className="basketPage">
            <Header />
            <main>
                <div className="way">
                    <div className="home">
                        Asosiy sahifa
                    </div>
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6.66699 4.66666L9.33366 7.99999L6.66699 11.3333" stroke="#5A696E" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    <span style={{ color: "#B0B7BA" , marginLeft:"10px"}}>Savatcha</span>
                </div>
                <div className="head">
                    Savatcha
                    {basket?.products?.length !== 0 && (
                        <button className="clear" onClick={() => mutateAsync()}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_8898_3313)">
                                    <path d="M9 21C10.1046 21 11 20.1046 11 19C11 17.8954 10.1046 17 9 17C7.89543 17 7 17.8954 7 19C7 20.1046 7.89543 21 9 21Z" stroke="#B0B7BA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M17 21C18.1046 21 19 20.1046 19 19C19 17.8954 18.1046 17 17 17C15.8954 17 15 17.8954 15 19C15 20.1046 15.8954 21 17 21Z" stroke="#B0B7BA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M3 3H5L7 15C7.21572 15.6135 7.62494 16.1402 8.16602 16.501C8.7071 16.8617 9.35075 17.0368 10 17H17C17.6493 17.0368 18.2929 16.8617 18.834 16.501C19.3751 16.1402 19.7843 15.6135 20 15L21 8H18.6995M5.8 8H8.54448" stroke="#B0B7BA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M11.2344 5.61563L15.9819 10.3631M15.9819 5.61563L11.2344 10.3631" stroke="#B0B7BA" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_8898_3313">
                                        <rect width="24" height="24" fill="white" />
                                    </clipPath>
                                </defs>
                            </svg>
                            Tozalash
                        </button>
                    )}
                </div>
                {basket?.products?.length !== 0 ? (
                    <div className="all">
                        <div className="restaurantAndProducts">
                            <div className="restaurantContent">
                                <div className="aboutRestaurant">
                                    <span>Buyurtma qilinayotgan restoran</span>
                                    <div className="name">{basket?.restaurant?.name}</div>
                                </div>
                            </div>
                            <div className="products">
                                {basket?.products?.map(item => (
                                    <BasketCard id={item?.id} product={item?.product} />
                                ))}
                            </div>
                        </div>
                        <Order totalPrice={basket?.cost_of_products || 0} orderPrice={basket?.cost_of_delivery || 0} />
                    </div>
                ) : (
                    <EmptyBasket />
                )}
            </main>
            <Footer />
        </div>
    )
}