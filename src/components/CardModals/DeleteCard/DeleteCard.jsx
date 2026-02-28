import "./DeleteCard.scss"

import { useMutation } from "@tanstack/react-query"
import { deleteCardQueryFn } from "../../../services/queries/queries"
import toast from "react-hot-toast"
import { ClipLoader } from "react-spinners"

export default function DeleteCard({ setIsCard, setIsDelete, setDeletingId, cardId }) {

    const { mutateAsync, isPending } = useMutation({
        mutationKey: ["deleteCard"],
        mutationFn: () => deleteCardQueryFn(localStorage.getItem("token"), cardId),
        onSuccess: () => {
            toast.success("Karta o'chirildi!", { position: "top-right" })
            setDeletingId(null)
            setIsDelete(false)
            setIsCard(false)
        },
        onError: () => {
            toast.error("Kartani o'chirib bo'lmadi!", { position: "top-right" })
            setDeletingId(null)
            setIsDelete(false)
        }
    })

    async function handleDelete() {
        try {
            await mutateAsync()
        } catch (err) {
            console.error("delete card err:", err)
        }
    }

    return (
        <div className="deleteCardModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsDelete(false)
            }
        }}>
            <div className="content">
                <button
                    className="close"
                    onClick={() => setIsDelete(false)}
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
                        <path d="M36.666 31C36.666 33.2091 34.8752 35 32.666 35H7.33301C5.12387 35 3.33301 33.2091 3.33301 31V19.583H36.666V31ZM10 26.667C9.07963 26.667 8.33318 27.4127 8.33301 28.333C8.33301 29.2535 9.07953 30 10 30C10.9203 29.9998 11.666 29.2534 11.666 28.333C11.6658 27.4128 10.9202 26.6672 10 26.667ZM36.666 17.083H3.33301V12.917H36.666V17.083ZM32.666 5C34.8752 5 36.666 6.79086 36.666 9V10.417H3.33301V9C3.33301 6.79086 5.12387 5 7.33301 5H32.666Z" fill="white" />
                    </svg>
                </div>
                <div className="title">Kartani o‘chirish</div>
                <p>Siz kartani rostdan ham o’chirmoqchimisiz?</p>
                <div className="buttons">
                    <button className="bekor" onClick={() => setIsDelete(false)}>Bekor qilish</button>
                    <button disabled={isPending} className="delete" onClick={handleDelete}>
                        {isPending ? (
                            <ClipLoader color="#12282F" />
                        ) : "O‘chirish"}
                    </button>
                </div>
            </div>
        </div>
    )
}