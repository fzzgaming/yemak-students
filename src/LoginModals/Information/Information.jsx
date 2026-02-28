import { useState, useRef } from "react"
import "./Information.scss"
export default function Information({ setIsModal, isModal, setName, setSurname, setGender, setIsLogged }) {
    const [ism, setIsm] = useState("")
    const [familiya, setFamiliya] = useState("")
    const [date, setDate] = useState("")
    const ismRef = useRef(null)
    const familiyaRef = useRef(null)
    const dateRef = useRef(null)
    const isDisabled = ism.trim() !== "" && familiya.trim() !== "" && date !== ""
    const handleSubmit = async (e) => {
        e.preventDefault()
        localStorage.setItem("ism", ism.trim())
        setName(ism.trim())
        localStorage.setItem("familiya", familiya.trim())
        setSurname(familiya.trim())
        localStorage.setItem("date", date)
        localStorage.setItem("isLogged", "true")
        localStorage.setItem("gender", selectedGender)
        setGender(selectedGender)
        setIsLogged(true)
        setIsModal(false)
    }

    const [selectedGender, setSelectedGender] = useState("male")

    return (
        <>
            {isModal && (
                <div className="informationModal">
                    <div className="content">
                        <div className="head">Foydalanuvchi Ma'lumotlari</div>
                        <div className="main">
                            <form onSubmit={handleSubmit}>
                                <span>Ism</span>
                                <div className="input" onClick={() => ismRef.current?.focus()}>
                                    <div className="img">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <ellipse cx="10" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                            <ellipse cx="10" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <input
                                        ref={ismRef}
                                        type="text"
                                        placeholder="Ismingizni kiriting..."
                                        value={ism}
                                        onChange={(e) => setIsm(e.target.value)}
                                    />
                                </div>
                                <span>Familiya</span>
                                <div className="input" onClick={() => familiyaRef.current?.focus()}>
                                    <div className="img">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <ellipse cx="10" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                            <ellipse cx="10" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <input
                                        ref={familiyaRef}
                                        type="text"
                                        placeholder="Familiyangizni kiriting..."
                                        value={familiya}
                                        onChange={(e) => setFamiliya(e.target.value)}
                                    />
                                </div>
                                <span>Tug'ilgan Sana</span>
                                <div className="input" onClick={() => dateRef.current?.focus()}>
                                    <div className="img">
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <ellipse cx="10" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                            <ellipse cx="10" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <input
                                        ref={dateRef}
                                        type="date"
                                        value={date}
                                        onChange={(e) => setDate(e.target.value)}
                                    />
                                </div>
                                <span>Jins</span>
                                <div className="genders">
                                    <div className="custom-checkbox">
                                        <input
                                            type="checkbox"
                                            id="maleCheckbox"
                                            checked={selectedGender === "male"}
                                            onChange={() => setSelectedGender("male")}
                                        />
                                        <label htmlFor="maleCheckbox" className={selectedGender === "male" ? "checked" : ""}>
                                            <span className="dot">
                                                <div className="dotIn"></div>
                                            </span>
                                            <div className="label-content">Erkak</div>
                                        </label>
                                    </div>

                                    <div className="custom-checkbox">
                                        <input
                                            type="checkbox"
                                            id="femaleCheckbox"
                                            checked={selectedGender === "female"}
                                            onChange={() => setSelectedGender("female")}
                                        />
                                        <label htmlFor="femaleCheckbox" className={selectedGender === "female" ? "checked" : ""}>
                                            <span className="dot">
                                                <div className="dotIn"></div>
                                            </span>
                                            <div className="label-content">Ayol</div>
                                        </label>
                                    </div>
                                </div>
                                <button className="save" disabled={!isDisabled}>
                                    Saqlash
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
// import { useMutation } from "@tanstack/react-query"
// import { postNameQueryFn } from "../../services/queries/queries"
// import { ClipLoader } from "react-spinners"

// const { mutateAsync, isPending } = useMutation({
//     mutationKey: ["information"],
//     mutationFn: () => postNameQueryFn(ism, familiya, localStorage.getItem("isLogged"), date),
//     onSuccess: () => {
//         setIsModal(false)
//         localStorage.setItem("isLogged", "true")
//     }
// })

// await mutateAsync()

{/* {!isPending ? "Saqlash" : <ClipLoader color="#12282F" />} */ }