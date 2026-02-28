import { useRef, useState, useEffect } from "react"
import "./ProfileDown.scss"
import ExitProfile from "../RedModal/ExitProfile"
import PersonalInfo from "../PersonalInfo/PersonalInfo"
import { useMutation } from "@tanstack/react-query"
import { getCardsQueryFn } from "../../services/queries/queries"
import EmptyCards from "../CardModals/EmptyCards/EmptyCards"
import { MoonLoader } from "react-spinners"
import Cards from "../CardModals/Cards/Cards"

export default function ProfileDown({ setIsDrop, displayName, phoneNumber, setIsm, setFamiliya, setGender, setIsLogged }) {
    const dropdownRef = useRef(null)
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDrop(false)
            }
        }
        document.addEventListener("click", handleClickOutside)
        return () => document.removeEventListener("click", handleClickOutside)
    }, [setIsDrop])

    const [isProfile, setIsProfile] = useState(false)
    const [isExit, setIsExit] = useState(false)
    const [isCard, setIsCard] = useState(false)

    useEffect(() => {
        document.body.style.overflow = isExit || isCard || isProfile ? "hidden" : "auto"
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [isExit, isCard, isProfile])

    const [isEmptyCards, setIsEmptyCards] = useState(false)

    const [cards, setCards] = useState([])

    const { mutateAsync, isPending } = useMutation({
        mutationKey: ["getCards"],
        mutationFn: () => getCardsQueryFn(localStorage.getItem("token")),
        onSuccess: (res) => {
            if (res?.data?.data?.cards?.length === 0) {
                setIsEmptyCards(true)
            } else {
                setIsEmptyCards(false)
                setCards(res?.data?.data?.cards)
            }
        }
    })

    async function handleClickCard() {
        await mutateAsync()
        !isPending && setIsCard(true)
    }

    return (
        <>
            <div ref={dropdownRef} className="profileDropdown" onClick={(e) => e.stopPropagation()}>
                <div className="aboutP">
                    <div className="img">
                        <svg width="32" height="32" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="9.99984" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" stroke-linejoin="round" />
                            <ellipse cx="9.99984" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" stroke-linejoin="round" />
                        </svg>
                    </div>
                    {displayName}
                    <div className="phone">{phoneNumber}</div>
                </div>
                <ul className="options">
                    <li onClick={() => setIsProfile(true)}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="10.0003" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                            <ellipse cx="10.0003" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                        </svg>
                        <div className="text">Shaxsiy ma’lumotlar</div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 7L14 12L10 17" stroke="#B0B7BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </li>
                    <li onClick={handleClickCard}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1.66699 5.83333C1.66699 3.99238 3.15938 2.5 5.00033 2.5H15.0003C16.8413 2.5 18.3337 3.99238 18.3337 5.83333V14.1667C18.3337 16.0076 16.8413 17.5 15.0003 17.5H5.00033C3.15938 17.5 1.66699 16.0076 1.66699 14.1667V5.83333Z" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                            <path d="M1.66699 5.83333H18.3337V9.16666H1.66699V5.83333Z" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                            <path d="M6.66667 14.1667H5" stroke="#B0B7BA" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                        <div className="text">Mening kartalarim</div>
                        {isPending ? (
                            <MoonLoader color="#B0B7BA" size={18} />
                        ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M10 7L14 12L10 17" stroke="#B0B7BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        )}
                    </li>
                    <li onClick={() => setIsExit(true)}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M15 11.6667L15.9596 10.7071C16.3501 10.3166 16.3501 9.68342 15.9596 9.29289L15 8.33333" stroke="#FF5A5A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M15.833 10L10.833 10M3.33301 14.3886V6.05527M13.333 14.3886C13.333 15.3091 12.5868 16.0553 11.6663 16.0553H8.33301M13.333 6.05527C13.333 5.1348 12.5868 4.38861 11.6663 4.38861H8.33301M4.07517 16.5501L5.74184 17.6612C6.84943 18.3996 8.33301 17.6056 8.33301 16.2744V4.16947C8.33301 2.83831 6.84943 2.04432 5.74184 2.78272L4.07517 3.89383C3.61151 4.20294 3.33301 4.72333 3.33301 5.28058V15.1633C3.33301 15.7206 3.61151 16.2409 4.07517 16.5501Z" stroke="#FF5A5A" strokeWidth="1.6" strokeLinecap="round" />
                        </svg>
                        <div className="text">Akkauntdan chiqish</div>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M10 7L14 12L10 17" stroke="#B0B7BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </li>
                </ul>
            </div>
            {isCard && !isEmptyCards && <Cards setIsCard={setIsCard} cards={cards} />}
            {isCard && isEmptyCards && <EmptyCards setIsCard={setIsCard} />}
            {isExit && <ExitProfile setFamiliya={setFamiliya} setGender={setGender} setIsLogged={setIsLogged} setIsm={setIsm} setIsDrop={setIsDrop} setIsExit={setIsExit} />}
            {isProfile && <PersonalInfo setIsLogged={setIsLogged} setIsProfile={setIsProfile} setIsDrop={setIsDrop} setIsm={setIsm} setFamiliya={setFamiliya} setGender={setGender} />}
        </>
    )
}