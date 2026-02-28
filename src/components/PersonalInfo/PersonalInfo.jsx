// import { useQuery, useMutation } from "@tanstack/react-query"
import "./PersonalInfo.scss"
// import { getUserData, postNameQueryFn } from "../../services/queries/queries"
import LoadingModal from "../LoadingModal/LoadingModal"
import { useState } from "react"
import toast from "react-hot-toast"
import ExitProfile from "../RedModal/ExitProfile"
// import { ClipLoader } from "react-spinners"

export default function PersonalInfo({ setIsProfile, setIsDrop, setIsm, setFamiliya, setGender, setIsLogged }) {

    function formatPhoneNumber(raw) {
        raw = raw.replace(/\D/g, "")

        let result = "+998 "
        if (raw.length > 0) result += raw.slice(0, 2)
        if (raw.length > 2) result += " " + raw.slice(2, 5)
        if (raw.length > 5) result += " " + raw.slice(5, 7)
        if (raw.length > 7) result += " " + raw.slice(7)

        return result
    }

    const formattedPhone = formatPhoneNumber(localStorage.getItem("phoneNumber"))

    // const { data, isLoading } = useQuery({
    //     queryKey: ["getUserData"],
    //     queryFn: () => getUserData(localStorage.getItem("token")),
    // })

    // const { mutateAsync, isPending } = useMutation({
    //     mutationKey: ["save_infos"],
    //     mutationFn: () => postNameQueryFn(fullname.split(" ")[1] || "", fullname.split(" ")[0] || "", localStorage.getItem("token"), date),
    //     onSuccess: () => {
    //         toast.success("Saved Successfully!", {
    //             position: "top-center",
    //         });
    //         setIsProfile(false)
    //     },
    //     onError: () => {
    //         toast.error("Something Went Wrong!", {
    //             position: "top-center",
    //         })
    //     },
    // })

    // const [fullname, setFullname] = useState(`${data?.data?.data?.last_name} ${data?.data?.data?.first_name}`)
    // const [date, setDate] = useState(data?.data?.data?.birth_day)

    const [selectedGender, setSelectedGender] = useState(localStorage.getItem("gender") || "")
    const [date, setDate] = useState(localStorage.getItem("date") || "")
    const [fullname, setFullname] = useState(`${localStorage.getItem("familiya") || ""} ${localStorage.getItem("ism") || ""}`.trim())

    function handleSave() {
        if (date && fullname && selectedGender) {
            // mutateAsync()
            localStorage.setItem("ism", fullname.trim().split(" ").slice(1).join(" "))
            setIsm(fullname.trim().split(" ").slice(1).join(" "))
            localStorage.setItem("familiya", fullname.trim().split(" ")[0])
            setFamiliya(fullname.trim().split(" ")[0])
            localStorage.setItem("gender", selectedGender)
            setGender(selectedGender)
            localStorage.setItem("date", date)
            setDate(date)
            setIsProfile(false)
            setIsDrop(false)
            toast.success("Ma'lumotlar saqlandi!", {
                position: "top-center",
            })
        }else{
            toast.error("Barcha bo'shliqlarni to'ldiring!", {
                position: "top-right"
            })
        }
    }

    const [isDelete, setIsDelete] = useState(false)

    if (isDelete) {
        return <ExitProfile setFamiliya={setFamiliya} setGender={setGender} setIsDrop={setIsDrop} setIsExit={setIsDelete} setIsLogged={setIsLogged} setIsm={setIsm} />
    }

    // if (isLoading) {
    //     return <LoadingModal isLoading={isLoading} />
    // }

    return (
        <div className="personalInfoModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsProfile(false)
            }
        }}>
            <div className="content">
                <div className="head1">
                    Shaxsiy ma’lumotlar
                    <button className="close" onClick={() => {
                        setIsProfile(false)
                    }}>
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.9498 9.05029L9.05029 18.9498M18.9498 18.9497L9.05029 9.05023" stroke="#5A696E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div className="main">
                    <div className="image">
                        <svg width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="9.99984" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" stroke-width="1.6" stroke-linejoin="round" />
                            <ellipse cx="9.99984" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" stroke-width="1.6" stroke-linejoin="round" />
                        </svg>
                    </div>
                    <div className="deleteImg">Rasmni o‘chirish</div>
                    <span>To‘liq ism</span>
                    <input type="text" className="fullNameInput" value={fullname} onChange={(e) => setFullname(e.target.value)} />
                    <div className="dateAndNumber">
                        <div className="date">
                            <span className="text">Tug‘ilgan sana</span>
                            <div className="dateInput" onClick={() => document.querySelector(".dateInputReal").showPicker() || document.querySelector(".dateInputReal").focus()}>
                                <input className="dateInputReal" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                                <svg onClick={() => document.querySelector(".dateInputReal").focus()} width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M13.333 1.66667V4.16667" stroke="#5A696E" strokeWidth="1.5" strokeLinecap="round" />
                                    <path d="M6.66699 1.66667V4.16667" stroke="#5A696E" strokeWidth="1.5" strokeLinecap="round" />
                                    <path d="M2.5 6.91667C2.5 4.70753 4.29086 2.91667 6.5 2.91667H13.5C15.7091 2.91667 17.5 4.70753 17.5 6.91667V14.3333C17.5 16.5425 15.7091 18.3333 13.5 18.3333H6.5C4.29086 18.3333 2.5 16.5425 2.5 14.3333V6.91667Z" stroke="#5A696E" stroke-width="1.5" />
                                    <path d="M2.5 7.5H17.5" stroke="#5A696E" strokeWidth="1.5" strokeLinecap="round" />
                                </svg>
                            </div>
                        </div>
                        <div className="number">
                            <span className="text">Telefon raqam</span>
                            <input
                                type="tel"
                                value={formattedPhone}
                                inputMode="numeric"
                                pattern="[0-9]*"
                                readOnly
                                className="formatted-phone"
                            />
                        </div>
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
                    <div className="buttons">
                        <div className="two">
                            <button className="delete" onClick={() => setIsDelete(true)}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M5 8V18C5 20.2091 6.79086 22 9 22H15C17.2091 22 19 20.2091 19 18V8M14 11V17M10 11L10 17M16 5L14.5937 2.8906C14.2228 2.3342 13.5983 2 12.9296 2H11.0704C10.4017 2 9.7772 2.3342 9.40627 2.8906L8 5M16 5H8M16 5H21M8 5H3" stroke="#FF5A5A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                            <button className="bekor" onClick={() => setIsProfile(false)}>Bekor qilish</button>
                        </div>
                        <button className="save" onClick={handleSave}>
                            {/* {isPending ? <ClipLoader color="#12282F" /> : "Saqlash"} */}
                            Saqlash
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}