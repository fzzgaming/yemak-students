import { useState } from "react"
import "./EmptyCards.scss"
import AddingCard from "../AddingCard/AddingCard"

export default function EmptyCards({ setIsCard }) {

    const [isAddCard, setIsAddCard] = useState(false)

    if (isAddCard) {
        return <AddingCard setIsCard={setIsCard} setIsAdding={setIsAddCard} />
    }

    return (
        <>
            <div className="emptyCardsModal" onClick={(e) => {
                e.stopPropagation()
                if (e.target === e.currentTarget) {
                    setIsCard(false)
                }
            }}>
                <div className="content">
                    <button
                        className="close"
                        onClick={() => {
                            setIsCard(false)
                        }}
                    >
                        <svg
                            width="28"
                            height="28"
                            viewBox="0 0 28 28"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M18.9498 9.05029L9.05029 18.9498M18.9498 18.9497L9.05029 9.05023"
                                stroke="#5A696E"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            />
                        </svg>
                    </button>
                    <div className="img">
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M31.667 27.083C32.3571 27.0832 32.9168 27.6429 32.917 28.333V30.417H35C35.6904 30.417 36.25 30.9766 36.25 31.667C36.2498 32.3572 35.6902 32.917 35 32.917H32.917V35C32.917 35.6902 32.3572 36.2498 31.667 36.25C30.9766 36.25 30.417 35.6904 30.417 35V32.917H28.333C27.6429 32.9168 27.0832 32.3571 27.083 31.667C27.083 30.9767 27.6428 30.4172 28.333 30.417H30.417V28.333C30.4172 27.6428 30.9767 27.083 31.667 27.083ZM36.666 24C36.666 24.5523 36.2183 25 35.666 25H27.333C25.124 25.0002 23.333 26.791 23.333 29V34C23.333 34.5523 22.8853 35 22.333 35H7.33301C5.12402 34.9998 3.33301 33.209 3.33301 31V19.583H36.666V24ZM10 26.667C9.07978 26.6672 8.33318 27.4128 8.33301 28.333C8.33301 29.2534 9.07967 29.9998 10 30C10.9203 29.9998 11.666 29.2534 11.666 28.333C11.6658 27.4128 10.9202 26.6672 10 26.667ZM36.666 17.083H3.33301V12.917H36.666V17.083ZM32.666 5C34.8752 5 36.666 6.79086 36.666 9V10.417H3.33301V9C3.33301 6.79097 5.12402 5.00018 7.33301 5H32.666Z" fill="white" />
                        </svg>
                    </div>
                    <div className="title">Sizda hali kartalar mavjud emas</div>
                    <p>Kartangizni qo‘shing va hech qanday qiyinchiliklarsiz onlayn to‘lov qiling</p>
                    <button className="add" onClick={() => setIsAddCard(true)}>Karta qo‘shish</button>
                </div>
            </div>
        </>
    )
}