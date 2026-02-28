import { useMutation } from "@tanstack/react-query"
import "./AddingCard.scss"
import { useState, useRef } from "react"
import { addCardQueryFn } from "../../../services/queries/queries"
import toast from "react-hot-toast"
import { ClipLoader } from "react-spinners"
import Tasdiqlash from "../Tasdiqlash/Tasdiqlash"

export default function AddingCard({ setIsAdding, setIsCard }) {
    const [digits, setDigits] = useState("")
    const [expRaw, setExpRaw] = useState("")
    const expInputRef = useRef(null)

    const formatDigits = () => {
        const d = digits.replace(/\D/g, "")
        return d.replace(/(.{4})/g, "$1 ").trim()
    }

    const formatExpDate = () => {
        const raw = expRaw.replace(/\D/g, "").slice(0, 4)
        if (raw.length <= 2) return raw
        return raw.slice(0, 2) + "/" + raw.slice(2)
    }

    const handleCardChange = (e) => {
        const raw = e.target.value.replace(/\D/g, "")
        setDigits(raw.slice(0, 16))
        if (raw.length === 16) {
            expInputRef.current?.focus()
        }
    }

    const handleExpChange = (e) => {
        const raw = e.target.value.replace(/\D/g, "")
        setExpRaw(raw.slice(0, 4))
    }

    const handleExpKeyDown = (e) => {
        const value = formatExpDate()
        const cursorPos = e.target.selectionStart

        if (e.key === "Backspace") {
            if (cursorPos === 3 && value[2] === "/") {
                e.preventDefault()
                setExpRaw(expRaw.slice(0, 2))
                setTimeout(() => {
                    e.target.setSelectionRange(2, 2)
                }, 0)
            }
        } else if (e.key === "ArrowRight" && cursorPos === 2 && value[2] === "/") {
            e.preventDefault()
            e.target.setSelectionRange(3, 3)
        } else if (e.key === "ArrowLeft" && cursorPos === 3 && value[2] === "/") {
            e.preventDefault()
            e.target.setSelectionRange(2, 2)
        }
    }

    const disabled = digits.length !== 16 || expRaw.length !== 4

    const [isTasdiq, setIsTasdiq] = useState(false)

    const [cardId, setCardId] = useState("")

    const { mutateAsync, isPending } = useMutation({
        mutationKey: ["add_card"],
        mutationFn: () => addCardQueryFn(
            localStorage.getItem("token"),
            digits,
            expRaw
        ),
        onSuccess: (res) => {
            setCardId(res?.data?.data?.id)
            setIsTasdiq(true)
            setDigits("")
            setExpRaw("")
            toast.success("Telefon raqamingizga kod bordi!", { position: "top-right" })
        },
        onError: () => {
            toast.error("Karta qo'shishda muammo yuz berdi", {
                position: "top-right"
            })
        }
    })

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await mutateAsync()
        } catch (error) {
            console.error("Add card error:", error)
        }
    }

    if (isTasdiq) {
        return <Tasdiqlash setIsTasdiq={setIsTasdiq} setIsCard={setIsCard} id={cardId} />
    }

        return (
            <div className="addingCardModal" onClick={(e) => {
                e.stopPropagation()
                if (e.target === e.currentTarget) {
                    setIsAdding(false)
                    setIsCard(false)
                    setDigits("")
                    setExpRaw("")
                }
            }}>
                <div className="content">
                    <div className="head">
                        Mening kartalarim
                        <button
                            className="close"
                            onClick={() => {
                                setIsAdding(false)
                                setIsCard(false)
                                setDigits("")
                                setExpRaw("")
                            }}
                        >
                            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                    d="M18.9498 9.05029L9.05029 18.9498M18.9498 18.9497L9.05029 9.05023"
                                    stroke="#5A696E"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                    <form className="main" onSubmit={handleSubmit}>
                        <span>Karta raqami</span>
                        <div className="input" onClick={() => {
                            document.getElementById("cardInput")?.focus()
                        }}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="18.333" y="2.5" width="15" height="16.6667" rx="4" transform="rotate(90 18.333 2.5)" stroke="#B0B7BA" strokeWidth="1.5" />
                                <circle cx="5.00033" cy="14.1667" r="0.833333" fill="#B0B7BA" />
                                <path d="M1.66634 5.83337L18.333 5.83337L18.333 9.16671L1.66634 9.16671L1.66634 5.83337Z" stroke="#B0B7BA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <input
                                type="text"
                                id="cardInput"
                                autoFocus
                                placeholder="0000 0000 0000 0000"
                                maxLength={19}
                                value={formatDigits()}
                                onChange={handleCardChange}
                                aria-label="Karta raqami"
                            />
                        </div>
                        <span>Amal qilish muddati</span>
                        <div className="input" onClick={() => {
                            expInputRef.current?.focus()
                        }}>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="18.333" y="2.5" width="15" height="16.6667" rx="4" transform="rotate(90 18.333 2.5)" stroke="#B0B7BA" strokeWidth="1.5" />
                                <circle cx="5.00033" cy="14.1667" r="0.833333" fill="#B0B7BA" />
                                <path d="M1.66634 5.83337L18.333 5.83337L18.333 9.16671L1.66634 9.16671L1.66634 5.83337Z" stroke="#B0B7BA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <input
                                ref={expInputRef}
                                type="text"
                                id="expDateInput"
                                placeholder="MM/YY"
                                maxLength={5}
                                value={formatExpDate()}
                                onChange={handleExpChange}
                                onKeyDown={handleExpKeyDown}
                                aria-label="Amal qilish muddati"
                            />
                        </div>
                        <button className="submit" disabled={disabled || isPending}>
                            {isPending ? <ClipLoader color="#12282F" /> : "Saqlash"}
                        </button>
                    </form>
                </div>
            </div>
        )
}