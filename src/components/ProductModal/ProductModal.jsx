import "./ProductModal.scss"

import plus from "/img/plus.svg"
import minus from "/img/minus.svg"

import { useState } from "react"
import toast from "react-hot-toast"
import { useMutation } from "@tanstack/react-query"
import { addProduct } from "../../services/queries/queries"
import { ClipLoader } from "react-spinners"

export default function ProductModal({ selectedCard, setSelectedCard }) {
    const [count, setCount] = useState(1)
    function plusCount() {
        setCount(prev => prev += 1)
    }
    function minusCount() {
        setCount(prev => prev > 1 ? prev - 1 : prev)
    }
    const { mutateAsync, isPending } = useMutation({
        mutationKey: ['add-product'],
        mutationFn: () => addProduct(localStorage.getItem("token"), selectedCard?.id, count),
        onSuccess: () => {
            setSelectedCard(null)
            setCount(1)
        },
        onError: () => {
            setSelectedCard(null)
            setCount(1)
            toast.error("Savatchaga mahsulot qo'shishda xatolik yuz berdi!")
        }
    })
    return (
        <div className="productModal" onClick={(e) => {
            if (e.target === e.currentTarget) {
                setSelectedCard(null)
                setCount(1)
            }
        }}>
            <div className="content">
                <div className="image">
                    <img
                        src={selectedCard.photo}
                        alt=""
                        onError={(e) => {
                            e.target.style.display = 'none'
                            e.target.nextElementSibling.style.display = 'block'
                        }} />
                    <p style={{ display: 'none', width: "344px", height: "179px", textAlign: "center", paddingTop: "99px" }}>Kechirasiz, mahsulot rasmi yo'q</p>
                    <button className="close" onClick={() => {
                        setSelectedCard(null)
                    }}>
                        <svg width="32" height="32" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.9498 9.05023L9.05029 18.9497M18.9498 18.9497L9.05029 9.05017" stroke="#c3c3c3ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                </div>
                <div className="name">{selectedCard.name}</div>
                {selectedCard.description && (
                    <div className="description">{selectedCard.description}</div>
                )}
                <div className="counter-part">
                    <div className="about">
                        <div className="miqdor">Miqdor</div>
                        <div className="howMuch">
                            <span>{count}</span> x {selectedCard.price} UZS
                        </div>
                    </div>
                    <div className="counter">
                        <button onClick={minusCount} className="minus"><img width={"20px"} height={"20px"} src={minus} alt="" /></button>
                        <div className="count">{count}</div>
                        <button className="plus" onClick={plusCount}><img width={"20px"} height={"20px"} src={plus} alt="" /></button>
                    </div>
                </div>
                <button disabled={isPending} className="add" onClick={() => {
                    toast.success("Savatchaga qo'shildi")
                    if (localStorage.getItem("isLogged") === "false") {
                        toast.error(
                            <span>
                                Savatchaga narsa qo'shish uchun avval <strong>FOYDALANUVCHI</strong> sifatida kiring!
                            </span>
                            , {
                                duration: 5000,
                                position:"top-right"
                            })
                        setSelectedCard(null)
                        setCount(1)
                    } else {
                        mutateAsync()
                    }
                }}>
                    {isPending ? (
                        <ClipLoader color="12282F" />
                    ) : (
                        `Savatchaga (${(count * selectedCard.price).toLocaleString()} UZS)`
                    )}
                </button>
            </div>
        </div>
    )
}