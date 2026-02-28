import { useState, useEffect } from "react"
import "./BasketCard.scss"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteProduct, setProductCount } from "../../services/queries/queries"
import toast from "react-hot-toast"
import LoadingModal from "../LoadingModal/LoadingModal"

export default function BasketCard({ product, id }) {

    const [count, setCount] = useState(product?.amount || 1)

    useEffect(() => {
        setCount(product?.amount || 1)
    }, [product?.amount])

    const queryClient = useQueryClient()

    const { mutateAsync: updateCount, isPending: isUpdating } = useMutation({
        mutationKey: ["setProductCount", id],
        mutationFn: () => setProductCount(localStorage.getItem("token"), id, count),
        onSuccess: () => {
            queryClient.invalidateQueries(["basket"])
        },
        onError: () => {
            toast.error("Mahsulot sonini o'zgartirishda xatolik yuz berdi!")
            setCount(product?.amount || 1)
        }
    })

    const { mutateAsync: remove, isPending: isDeleting } = useMutation({
        mutationKey: ["deleteProduct", id],
        mutationFn: () => deleteProduct(localStorage.getItem("token"), id),
        onSuccess: () => {
            queryClient.invalidateQueries(["basket"])
            toast.success("Mahsulot o'chirildi!", { position: "top-right" })
        },
        onError: () => {
            toast.error("Mahsulotni o'chirishda xatolik yuz berdi!", { position: "top-right" })
        }
    })

    const handleRemove = async () => {
        await remove()
    }

    const plus = () => {
        setCount(count + 1)
        updateCount()
    }

    const minus = () => {
        if (count > 1) {
            setCount(count - 1)
            updateCount()
        }
    }

    if (isDeleting || isUpdating) {
        return <LoadingModal isLoading={isDeleting || isUpdating} />
    }

    return (
        <div className="product" key={id}>
            <button className="deleteProduct" onClick={handleRemove}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.7283 5.27263L5.27344 10.7275M10.7283 10.7274L5.27344 5.2726" stroke="#5A696E" stroke-width="1.83467" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </button>
            <div className="imgProduct">
                <img
                    src={product.photo}
                    alt=""
                    onError={(e) => {
                        e.target.style.display = 'none'
                        e.target.nextElementSibling.style.display = 'block'
                    }} />
                <p style={{ display: 'none', width: "120px", height: "179px", textAlign: "center", paddingTop: "19px" }}>Kechirasiz, mahsulot rasmi yo'q</p>
            </div>
            <div className="aboutProduct">
                <div className="nameOfProduct">{product?.name}</div>
                <div className="size">{product?.size || "An'anaviy"}</div>
                <div className="price">
                    <div className="howMuch">
                        <span>{count}</span> x {product?.price} UZS
                    </div>
                    <div className="totalPriceOfProduct">{count * Number(product?.price)} UZS</div>
                </div>
                <div className="counter">
                    <button className="minus" onClick={minus}>
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.70605 11H16.2943" stroke="#12282F" stroke-width="1.83467" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                    <div className="amount">
                        {count}
                    </div>
                    <button className="plus" onClick={plus}>
                        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.70605 11H16.2943" stroke="#12282F" stroke-width="1.83467" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M11 16.4545L11 5.54545" stroke="#12282F" stroke-width="1.83467" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}