import { ClipLoader } from "react-spinners";
import Confirmation from "../Confirmation/Confirmation";
import "./PhoneNumber.scss"
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { numberLoginQueryFn } from "../../services/queries/queries";
import toast from "react-hot-toast";
export default function PhoneNumber({ setIsModal, isModal, setIsm, setFamiliya, setGender, setIsLogged }) {

    const [digits, setDigits] = useState("")

    const handleChange = (e) => {
        const raw = e.target.value.replace(/\D/g, "")
        setDigits(raw.slice(0, 9))
    }

    const handleKeyDown = (e) => {
        if (e.key === "Backspace") {
            const cursorPos = e.target.selectionStart
            const value = e.target.value

            if (value[cursorPos - 1] === " ") {
                e.preventDefault()
                const newPos = cursorPos - 1
                const newValue = value.slice(0, newPos - 1) + value.slice(newPos)
                const raw = newValue.replace(/\D/g, "")
                setDigits(raw)
            }
        }
    }

    const formatDigits = () => {
        const d = digits
        if (d.length === 0) return ""
        if (d.length <= 2) return d
        if (d.length <= 5) return d.slice(0, 2) + " " + d.slice(2)
        if (d.length <= 7) return d.slice(0, 2) + " " + d.slice(2, 5) + ' ' + d.slice(5)
        return d.slice(0, 2) + " " + d.slice(2, 5) + ' ' + d.slice(5, 7) + ' ' + d.slice(7)
    }
    const isDisabled = digits.length !== 9

    const [isNext, setIsNext] = useState(false)

    const { mutateAsync, isPending } = useMutation({
        mutationKey: ["phone_number"],
        mutationFn: () => numberLoginQueryFn(digits.replace(/\D/g, "")),
        onSuccess: () => {
            setIsNext(true)
            setIsModal(true)
            toast.success("Telefon raqamga kod yuborildi!")
        },
        onError: () => {
            toast.error("Too Many SMS Sent!\nPlease try again later.", {
                position: "top-right",
            })
        }
    })

    const handleSubmit = async () => {
        try {
            const res = await mutateAsync()
            const token = res?.data?.data?.access_token
            localStorage.setItem("token", token)
            localStorage.setItem("phoneNumber", digits)
        } catch (err) {
            console.error("error:", err)
        }
    }

    return (
        <>
            {!isNext && isModal ? (
                <div className="phoneNumberModal" onClick={(e) => {
                    if (e.target === e.currentTarget) {
                        setIsModal(false)
                    }
                }}>
                    <div className="content">
                        <div className="head">
                            Kirish
                            <button className="close" onClick={() => {
                                setIsModal(false)
                            }}>
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M18.9498 9.05029L9.05029 18.9498M18.9498 18.9497L9.05029 9.05023" stroke="#5A696E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        </div>
                        <div className="main">
                            <div className="info">Telefon raqamingizni kiriting va biz ushbu raqamga SMS orqali tasdiqlash kodini yuboramiz</div>
                            <form onSubmit={(e) => {
                                e.preventDefault()
                                handleSubmit()
                            }}>
                                <div className="title">Telefon raqami</div>
                                <div className="input" onClick={() => {
                                    document.getElementById("phoneInput")?.focus()
                                }}>
                                    <span>+998</span>
                                    <input type="text"
                                        id="phoneInput"
                                        autoFocus
                                        value={formatDigits()}
                                        onChange={handleChange}
                                        onKeyDown={handleKeyDown}
                                        placeholder="00 000 00 00"
                                        maxLength={13} />
                                </div>
                                <p>
                                    Davom etish orqali siz <span>Foydalanish qoidalari</span> va <span>Maxfiylik siyosati</span>ga rozilik bildirasiz
                                </p>
                                <button className="continue" disabled={isDisabled || isPending}>
                                    {!isPending && "Davom etish"}
                                    {isPending && <ClipLoader color="#12282F" />}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            ) : (
                <Confirmation setIsLogged={setIsLogged} setFamiliya={setFamiliya} setGender={setGender} setIsm={setIsm} isModal={isModal} setPhone={setDigits} setIsModal={setIsModal} phone={digits} setEdit={setIsNext} />
            )}
        </>
    )
}