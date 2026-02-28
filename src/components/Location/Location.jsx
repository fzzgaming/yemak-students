import { useState, useEffect } from "react"
import "./Location.scss"

export default function Location({ setIsLocation, setLocation, isLocation }) {

    useEffect(() => {
        document.body.style.overflow = isLocation ? "hidden" : "auto"
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [isLocation])

    const [inputLocation, setInputLocation] = useState("")

    const disabled = !inputLocation

    const handleSubmit = (e) => {
        e.stopPropagation()
        e.preventDefault()
        setLocation(inputLocation)
        setIsLocation(false)
    }

    return (
        <div className="locationModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsLocation(false)
                setInputLocation("")
            }
        }}>
            <div className="content">
                <div className="head">
                    Manzilni aniqlash
                    <button className="close" onClick={() => {
                        setIsLocation(false)
                        setInputLocation("")
                    }}>
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.9503 9.05029L9.05078 18.9498M18.9503 18.9497L9.05078 9.05023" stroke="#5A696E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div className="main">
                    <img src="/img/map.png" alt="" />
                    <form onSubmit={(e) => handleSubmit(e)}>
                        <span>Yetkazib berish manzili</span>
                        <input type="text" placeholder="Manzilni kiriting..." value={inputLocation} onChange={(e) => setInputLocation(e.target.value)} />
                        <span>Izoh</span>
                        <input type="text" placeholder="Mo‘ljal, vaqtlar va h.k." />
                        <button className="tasdiqlash" disabled={disabled}>Tasdiqlash</button>
                    </form>
                </div>
            </div>
        </div>
    )
}