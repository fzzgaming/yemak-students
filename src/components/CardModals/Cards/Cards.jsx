import "./Cards.scss"
import { useState } from "react"
import AddingCard from "../AddingCard/AddingCard"
import EmptyCards from "../EmptyCards/EmptyCards"
import DeleteCard from "../DeleteCard/DeleteCard"
export default function Cards({ cards, setIsCard }) {
    const [isAddCard, setIsAddCard] = useState(false)
    const [deletingId, setDeletingId] = useState(null)
    function formattedNum(number) {
        return number.slice(0, 4) + " " + number.slice(4, 8) + " " + number.slice(8, 12) + " " + number.slice(12)
    }
    function formattedExpDate(expDate) {
        return expDate.slice(0, 2) + "/" + expDate.slice(2)
    }
    async function handleDelete(card) {
        setDeletingId(card.id)
        setIsDelete(true)
    }
    const [isDelete, setIsDelete] = useState(false)

    if (isDelete) {
        return <DeleteCard cardId={deletingId} setDeletingId={setDeletingId} setIsCard={setIsCard} setIsDelete={setIsDelete} />
    }
    if (isAddCard) {
        return <AddingCard setIsCard={setIsCard} setIsAdding={setIsAddCard} />
    }
    return (
        <div className="cardsModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsCard(false)
            }
        }}>
            <div className="content">
                <div className="head">
                    Mening kartalarim
                    <button
                        className="close"
                        onClick={() => setIsCard(false)}
                        aria-label="Modalni yopish"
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
                </div>
                <div className="main">
                    <div className="cards">
                        {cards?.length > 0 ? (
                            cards.map(item => (
                                <div className="card" key={item.id}>
                                    <div className="img">
                                        <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="44" height="44" rx="22" fill="#FBFAFA" />
                                            <path d="M32 27C32 29.2091 30.2091 31 28 31H16C13.7909 31 12 29.2091 12 27V21.75H32V27ZM16 26.25C15.5858 26.25 15.25 26.5858 15.25 27C15.25 27.4142 15.5858 27.75 16 27.75H18C18.4142 27.75 18.75 27.4142 18.75 27C18.75 26.5858 18.4142 26.25 18 26.25H16ZM32 20.25H12V17.75H32V20.25ZM28 13C29.9527 13 31.5776 14.3995 31.9287 16.25H12.0713C12.4224 14.3995 14.0473 13 16 13H28Z" fill="#15CC69" />
                                        </svg>
                                    </div>
                                    <div className="about">
                                        <div className="num">{formattedNum(item?.number)}</div>
                                        <div className="date">{formattedExpDate(item?.exp_date)}</div>
                                    </div>
                                    <button
                                        className="delete"
                                        onClick={() => handleDelete(item)}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M5 8V18C5 20.2091 6.79086 22 9 22H15C17.2091 22 19 20.2091 19 18V8M14 11V17M10 11L10 17M16 5L14.5937 2.8906C14.2228 2.3342 13.5983 2 12.9296 2H11.0704C10.4017 2 9.7772 2.3342 9.40627 2.8906L8 5M16 5H8M16 5H21M8 5H3" stroke="#B0B7BA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </button>
                                </div>
                            ))
                        ) : (
                            <EmptyCards setIsCard={setIsCard} />
                        )}
                    </div>
                    <button
                        className="add"
                        onClick={() => setIsAddCard(true)}
                        aria-label="Yangi karta qo'shish"
                    >
                        Karta qo‘shish
                    </button>
                </div>
            </div>
        </div>
    )
}