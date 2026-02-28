import { useState, useEffect, useRef } from "react"
import "./Order.scss"
import { useQuery } from "@tanstack/react-query"
import { getCardsQueryFn } from "../../services/queries/queries"
import AddingCard from "../CardModals/AddingCard/AddingCard"
import Location from "../Location/Location"
import Time from "../Time/Time"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { clearBasketQueryFn } from "../../services/queries/queries"
export default function Order({ orderPrice, totalPrice }) {
    const [location, setLocation] = useState("")
    const [isLocation, setIsLocation] = useState(false)
    const [isTulov, setIsTulov] = useState(false)
    const [tulov, setTulov] = useState("")
    const [isAddCard, setIsAddCard] = useState(false)

    const tulovDropdownRef = useRef(null)

    useEffect(() => {
        document.body.style.overflow = isAddCard ? "hidden" : "auto"
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [isAddCard])

    const { data } = useQuery({
        queryKey: ['getCards'],
        queryFn: () => getCardsQueryFn(localStorage.getItem("token"))
    })

    function formattedNum(number) {
        return number.slice(0, 4) + " " + number.slice(4, 8) + " " + number.slice(8, 12) + " " + number.slice(12)
    }

    function formattedExpDate(expDate) {
        return expDate.slice(0, 2) + "/" + expDate.slice(2)
    }

    const handlePaymentSelection = (value) => {
        setTulov(value)
        setIsTulov(false)
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (tulovDropdownRef.current && !tulovDropdownRef.current.contains(event.target)) {
                setIsTulov(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    const [isTime, setIsTime] = useState(false)
    const [time, setTime] = useState("hozir")
    const [day, setDay] = useState("Bugun")

    const queryClient = useQueryClient()

    const {mutateAsync} = useMutation({
        mutationKey: ["clearBasket"],
        mutationFn: () => clearBasketQueryFn(localStorage.getItem("token")),
        onSuccess: () => {
            queryClient.invalidateQueries(["basket"])
        }
    })

    const disabled = !(tulov && location)

    if (isTime) {
        return <Time setDay={setDay} setIsTime={setIsTime} setTime={setTime} isTime={isTime} />
    }

    if (isAddCard) {
        return <AddingCard setIsAdding={setIsAddCard} setIsCard={setIsAddCard} />
    }

    if (isLocation) {
        return <Location setIsLocation={setIsLocation} setLocation={setLocation} isLocation={isLocation} />
    }

    return (
        <div className="order">
            <div className="title">Buyurtmani rasmiylashtirish</div>
            <div className="modals">
                <button className="location" onClick={() => setIsLocation(true)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="11" r="3" stroke="#B0B7BA" stroke-width="2" />
                        <path d="M21 10.8889C21 15.7981 15.375 22 12 22C8.625 22 3 15.7981 3 10.8889C3 5.97969 7.02944 2 12 2C16.9706 2 21 5.97969 21 10.8889Z" stroke="#B0B7BA" stroke-width="2" />
                    </svg>
                    <div className="aboutModal">
                        <span>Yetkazib berish manzili</span>
                        {location ? location : "Manzil tanlanmagan"}
                    </div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 7L14 12L10 17" stroke="#B0B7BA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
                <div className="line"></div>
                <div className="tulov">
                    <button className="tulovContent" onClick={(e) => {
                        e.stopPropagation()
                        setIsTulov(!isTulov)
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 7C2 4.79086 3.79086 3 6 3H18C20.2091 3 22 4.79086 22 7V17C22 19.2091 20.2091 21 18 21H6C3.79086 21 2 19.2091 2 17V7Z" stroke="#B0B7BA" stroke-width="2" stroke-linejoin="round" />
                            <path d="M2 7H22V11H2V7Z" stroke="#B0B7BA" stroke-width="2" stroke-linejoin="round" />
                            <path d="M8 17H6" stroke="#B0B7BA" stroke-width="2" stroke-linecap="round" />
                        </svg>
                        <div className="aboutModal">
                            <span>To‘lov usuli</span>
                            {tulov ? tulov : "To’lov usuli tanlanmagan"}
                        </div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 7L14 12L10 17" stroke="#B0B7BA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    {isTulov && (
                        <div className="tulovDropdown" ref={tulovDropdownRef}>
                            <div className="cards">
                                {data?.data?.data?.cards?.map((card) => (
                                    <div className="card" key={card?.id} onClick={() => handlePaymentSelection(formattedNum(card?.number))}>
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            id={`card-${card?.id}`}
                                            checked={tulov === formattedNum(card?.number)}
                                            onChange={() => handlePaymentSelection(formattedNum(card?.number))}
                                        />
                                        <label htmlFor={`card-${card?.id}`}>
                                            <span className="dot">
                                                <div className="dotIn"></div>
                                            </span>
                                            <div className="label-content">
                                                <div className="num">{formattedNum(card?.number)}</div>
                                                <div className="expdate">{formattedExpDate(card?.exp_date)}</div>
                                            </div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                            <div className="naqdpul" onClick={() => handlePaymentSelection(formattedNum("Naqd pul orqali"))}>
                                <input
                                    type="radio"
                                    name="paymentMethod"
                                    id="cash"
                                    checked={tulov === "Naqd pul orqali"}
                                    onChange={() => handlePaymentSelection("Naqd pul orqali")}
                                />
                                <label htmlFor="cash">
                                    <span className="dot">
                                        <div className="dotIn"></div>
                                    </span>
                                    <div className="label-content">
                                        <div className="num">Naqd pul orqali</div>
                                    </div>
                                </label>
                            </div>
                            <button className="addCard" onClick={() => setIsAddCard(true)}>
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" fill="white" />
                                    <rect x="0.5" y="0.5" width="31" height="31" rx="7.5" stroke="#EDC843" />
                                    <path d="M16 11V21M21 16L11 16" stroke="#12282F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                Karta qo'shish
                            </button>
                        </div>
                    )}
                </div>
                <div className="line"></div>
                <button className="time" onClick={() => setIsTime(true)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 12H11C11 12.4304 11.2754 12.8126 11.6838 12.9487L12 12ZM13 7C13 6.44772 12.5523 6 12 6C11.4477 6 11 6.44772 11 7H12H13ZM14.6838 13.9487C15.2077 14.1233 15.774 13.8402 15.9487 13.3162C16.1233 12.7923 15.8402 12.226 15.3162 12.0513L15 13L14.6838 13.9487ZM12 12H13V7H12H11V12H12ZM12 12L11.6838 12.9487L14.6838 13.9487L15 13L15.3162 12.0513L12.3162 11.0513L12 12ZM22 12H21C21 16.9706 16.9706 21 12 21V22V23C18.0751 23 23 18.0751 23 12H22ZM12 22V21C7.02944 21 3 16.9706 3 12H2H1C1 18.0751 5.92487 23 12 23V22ZM2 12H3C3 7.02944 7.02944 3 12 3V2V1C5.92487 1 1 5.92487 1 12H2ZM12 2V3C16.9706 3 21 7.02944 21 12H22H23C23 5.92487 18.0751 1 12 1V2Z" fill="#B0B7BA" />
                    </svg>
                    <div className="aboutModal">
                        <span>Yetkazib berish vaqti</span>
                        {`${day}, ${time}`}
                    </div>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M10 7L14 12L10 17" stroke="#B0B7BA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
            </div>
            <div className="line"></div>
            <div className="taom">
                Taomlar
                <div className="narx">{totalPrice} UZS</div>
            </div>
            <div className="delivery">
                Yetkazib berish
                <div className="narx">{orderPrice} UZS</div>
            </div>
            <div className="totalPrice">
                Jami to'lov
                <div className="narx">
                    {Number(orderPrice) + Number(totalPrice)} UZS
                </div>
            </div>
            <div className="line"></div>
            <button className="tulash" disabled={disabled} onClick={() => mutateAsync()}>To‘lash</button>
        </div>
    )
}