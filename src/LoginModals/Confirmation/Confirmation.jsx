import { useMutation } from "@tanstack/react-query"
import "./Confirmation.scss"
import { useRef, useState, useEffect } from "react"
import { confirmCodeQueryFn, refetchCodeQueryFn } from "../../services/queries/queries"
import toast from "react-hot-toast"
import { ClipLoader } from "react-spinners"
import Information from "../Information/Information"
export default function Confirmation({ setIsModal, setEdit, isModal, phone, setPhone, setIsLogged, setIsm, setFamiliya, setGender }) {
    const inputCount = 4
    const [values, setValues] = useState(Array(inputCount).fill(""))
    const inputsRef = useRef([])
    const [timeLeft, setTimeLeft] = useState(59)
    const [isInputError, setIsInputError] = useState(false)
    const [isNext, setIsNext] = useState(false)
    useEffect(() => {
        if (timeLeft === 0) return
        const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000)
        return () => clearInterval(timer)
    }, [timeLeft])
    const { mutateAsync: getCode, isPending } = useMutation({
        mutationKey: ["getCode"],
        mutationFn: () => confirmCodeQueryFn(values.join(""), localStorage.getItem("token")),
        onError: () => {
            setIsInputError(true)
            toast.error("Kod Xato!", {
                position: "top-right",
            })
        },
        onSuccess: (res) => {
            const user = res?.data?.data
            if (user?.first_name && user?.last_name) {
                localStorage.setItem("isLogged", "true")
                localStorage.setItem("ism", user?.first_name)
                localStorage.setItem("familiya", user?.last_name)
                user?.birth_day && localStorage.setItem("date", user?.birth_day)
                setIsm(user?.first_name || "")
                setFamiliya(user?.last_name || "")
                setIsLogged(true)
                setIsModal(false)
            } else {
                setIsNext(true)
            }
        },
    })
    const handleConfirm = async (e) => {
        e.preventDefault()
        const allFilled = values.every((v) => v !== "")

        if (!allFilled) {
            setIsInputError(true)
            toast.error("Kod to'liq kiritilmadi!", { position: "top-right" })
            return
        }

        try {
            await getCode()
        } catch (err) {
            console.error("Confirmation error:", err)
        }
    }

    const { mutateAsync: resend } = useMutation({
        mutationKey: ["resend"],
        mutationFn: () => refetchCodeQueryFn(localStorage.getItem("token")),
    })

    const isDisabled = values.some((v) => v === "")
    if (isNext) {
        return (
            <Information setIsLogged={setIsLogged} setGender={setGender} setName={setIsm} setSurname={setFamiliya} setIsModal={setIsModal} isModal={isModal}/>
        )
    }
    return (
        <div className="confirmationModal">
            <div className="content">
                <div className="head">
                    Tasdiqlash
                    <button
                        className="close"
                        onClick={() => {
                            setIsModal(false)
                            setPhone("")
                            localStorage.removeItem("phoneNumber")
                            localStorage.removeItem("token")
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
                    <div className="info">
                        Telefon raqamingizga yuborilgan kodni kiritish orqali telefon raqamingizni tasdiqlang
                    </div>
                    <div className="edit">
                        <div className="phone">
                            +998 {phone.slice(0, 2) + " " + phone.slice(2, 5) + " " + phone.slice(5, 7) + " " + phone.slice(7)}
                        </div>
                        <button className="editBtn" onClick={() => setEdit(false)}>
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M2 14H14M9.18961 3.54114C9.18961 3.54114 9.18961 4.63089 10.2794 5.72064C11.3691 6.81039 12.4589 6.81039 12.4589 6.81039M4.87975 11.992L7.16823 11.6651C7.49833 11.618 7.80424 11.465 8.04003 11.2292L13.5486 5.72064C14.1505 5.11879 14.1505 4.14299 13.5486 3.54114L12.4589 2.45139C11.857 1.84954 10.8812 1.84954 10.2794 2.45139L4.77078 7.95997C4.53499 8.19576 4.38203 8.50167 4.33488 8.83177L4.00795 11.1202C3.9353 11.6288 4.3712 12.0647 4.87975 11.992Z"
                                    stroke="#5A696E"
                                    stroke-width="1.5"
                                    stroke-linecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                    <form action="" onSubmit={handleConfirm}>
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
                                    onChange={(e) => {
                                        const newVal = e.target.value
                                        if (/^\d$/.test(newVal)) {
                                            const updated = [...values]
                                            updated[i] = newVal
                                            setValues(updated)
                                            if (i < inputCount - 1) {
                                                inputsRef.current[i + 1]?.focus()
                                            }
                                        }
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === "Backspace") {
                                            const updated = [...values]
                                            if (values[i]) {
                                                updated[i] = ""
                                                setValues(updated)
                                            } else if (i > 0) {
                                                inputsRef.current[i - 1]?.focus()
                                                updated[i - 1] = ""
                                                setValues(updated)
                                            }
                                        }
                                    }}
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
                                    setTimeLeft(59)
                                    resend()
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
                            {!isPending && "Tasdiqlash"}
                            {isPending && <ClipLoader color="#12282F" />}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}