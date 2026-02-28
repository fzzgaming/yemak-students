import { useMutation } from "@tanstack/react-query"
import "./Tasdiqlash.scss"

import { useState, useRef, useEffect } from "react"
import { getVerifyCardCodeAgainQueryFn, verifyCardCodeQueryFn } from "../../../services/queries/queries"
import toast from "react-hot-toast"

import { ClipLoader } from "react-spinners"

export default function Tasdiqlash({ setIsCard, setIsTasdiq, id }) {

    const inputCount = 6
    const [values, setValues] = useState(Array(inputCount).fill(""))
    const inputsRef = useRef([])
    const [timeLeft, setTimeLeft] = useState(59)
    const [isInputError, setIsInputError] = useState(false)

    const isDisabled = values.some((v) => v === "")

    const { mutateAsync: getCodeAgain } = useMutation({
        mutationKey: ["getVerifyCodeAgain"],
        mutationFn: () => getVerifyCardCodeAgainQueryFn(localStorage.getItem("token"), id),
        onSuccess: () => {
            toast.success("Yangi kod yuborildi!", { position: "top-right" })
            setTimeLeft(59)
        },
        onError: () => {
            toast.error("Kod qayta yuborilmadi!", { position: "top-right" })
        }
    })

    const { mutateAsync: verifyCode, isPending } = useMutation({
        mutationKey: ["confirmVerifyCardCode"],
        mutationFn: () => verifyCardCodeQueryFn(localStorage.getItem("token"), id, values.join("")),
        onError: () => {
            toast.error("Noto'g'ri tasdiqlash kodi!", { position: "top-right" })
            setIsInputError(true)
        },
        onSuccess: () => {
            setValues(Array(inputCount).fill(""))
            setIsTasdiq(false)
            setIsCard(false)
            toast.success("Karta qo'shildi!", { position: "top-right" })
        }
    })

    useEffect(() => {
        if (timeLeft === 0) return
        const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
        return () => clearInterval(timer)
    }, [timeLeft])

    const handleConfirm = async (e) => {
        e.preventDefault()
        try {
            await verifyCode()
        } catch (err) {
            console.error("Verification error:", err)
        }
    }

    const handleInputChange = (e, index) => {
        const newVal = e.target.value
        if (/^\d$/.test(newVal) || newVal === "") {
            const updated = [...values]
            updated[index] = newVal
            setValues(updated)
            setIsInputError(false)
            if (newVal && index < inputCount - 1) {
                inputsRef.current[index + 1]?.focus()
            }
        }
    }

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace") {
            const updated = [...values]
            if (values[index]) {
                updated[index] = ""
                setValues(updated)
            } else if (index > 0) {
                updated[index - 1] = ""
                setValues(updated)
                inputsRef.current[index - 1]?.focus()
            }
        }
    }

    const formattedNumber = `+998 ${localStorage.getItem("phoneNumber").slice(0, 2)} ${localStorage.getItem("phoneNumber").slice(2, 5)} ${localStorage.getItem("phoneNumber").slice(5, 7)} ${localStorage.getItem("phoneNumber").slice(7)}`

    return (
        <>
            <div className="tasdiqlashModal" onClick={(e) => {
                e.stopPropagation()
                if (e.target === e.currentTarget) {
                    setIsTasdiq(false)
                    setIsCard(false)
                }
            }}>
                <div className="content">
                    <div className="head">
                        Tasdiqlash
                        <button
                            className="close"
                            onClick={() => {
                                setIsCard(false)
                                setIsTasdiq(false)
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
                    </div>
                    <div className="main">
                        <div className="info">Telefon raqamingizga yuborilgan kodni kiritish orqali telefon raqamingizni tasdiqlang</div>
                        <div className="phoneNumber">{formattedNumber}</div>
                        <form onSubmit={handleConfirm}>
                            <div className="title">Tasdiqlash kodi</div>
                            <div className="inputs">
                                {values.map((val, i) => (
                                    <input
                                        type="text"
                                        inputMode="numeric"
                                        pattern="[0-9]*"
                                        className={isInputError ? "inputError" : ""}
                                        key={i}
                                        maxLength={1}
                                        value={val}
                                        autoFocus={i === 0}
                                        ref={(el) => (inputsRef.current[i] = el)}
                                        onChange={(e) => handleInputChange(e, i)}
                                        onKeyDown={(e) => handleKeyDown(e, i)}
                                    />
                                ))}
                            </div>
                            {timeLeft > 0 ? (
                                <div className="timer">
                                    00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
                                </div>
                            ) : (
                                <button
                                    type="button"
                                    className="resend"
                                    onClick={() => {
                                        getCodeAgain()
                                    }}
                                >
                                    Qaytadan Yuborish
                                    <svg
                                        width="16"
                                        height="16"
                                        viewBox="0 0 16 16"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            d="M9.90478 1.33337L10.6902 3.39388C9.90043 2.93164 8.98116 2.66671 8.00002 2.66671C5.0545 2.66671 2.66669 5.05452 2.66669 8.00004C2.66669 8.97147 2.92641 9.88225 3.38019 10.6667M6.09526 14.6667L5.30984 12.6062C6.09959 13.0684 7.01887 13.3334 8.00002 13.3334C10.9455 13.3334 13.3334 10.9456 13.3334 8.00004C13.3334 7.02861 13.0736 6.11784 12.6198 5.33337"
                                            stroke="#15CC69"
                                            stroke-width="1.5"
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                        />
                                    </svg>
                                </button>
                            )}
                            <button className="confirm" disabled={isDisabled || isPending}>
                                {isPending ? <ClipLoader color="#12282F" size={20} /> : "Tasdiqlash"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}