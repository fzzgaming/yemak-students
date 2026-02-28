import "./ExitProfile.scss"

export default function ExitProfile({ setIsExit, setIsDrop, setIsLogged, setIsm, setFamiliya, setGender }) {

    function handleExit() {
        localStorage.setItem("isLogged", false)
        setIsLogged(false)
        localStorage.removeItem("ism")
        setIsm("")
        localStorage.removeItem("familiya")
        setFamiliya("")
        localStorage.removeItem("token")
        localStorage.removeItem("phoneNumber")
        localStorage.removeItem("date")
        localStorage.removeItem("gender")
        setGender("male")
        setIsDrop(false)
        setIsExit(false)
    }
    return (
        <div className="redModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsExit(false)
            }
        }}>
            <div className="content" onClick={(e) => {
                e.stopPropagation()
            }}>
                <button className="close" onClick={() => {
                    setIsExit(false)
                }}>
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18.9498 9.05029L9.05029 18.9498M18.9498 18.9497L9.05029 9.05023" stroke="#5A696E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </button>
                <div className="img">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M23.333 5.41699C27.7052 5.41699 31.2498 8.9609 31.25 13.333C31.25 14.0234 30.6904 14.583 30 14.583C29.3096 14.583 28.75 14.0234 28.75 13.333C28.7498 10.3416 26.3244 7.91699 23.333 7.91699H15.7734C17.1024 9.333 17.9169 11.2378 17.917 13.333V26.667C17.9169 28.7622 17.1024 30.667 15.7734 32.083H23.333C26.3244 32.083 28.7498 29.6584 28.75 26.667C28.75 25.9766 29.3096 25.417 30 25.417C30.6904 25.417 31.25 25.9766 31.25 26.667C31.2498 31.0391 27.7052 34.583 23.333 34.583H11.25C6.87785 34.583 3.33318 31.0391 3.33301 26.667V13.333C3.33318 8.9609 6.87785 5.41699 11.25 5.41699H23.333ZM31.9111 15.7832C32.3993 15.295 33.1906 15.295 33.6787 15.7832L35.833 17.9375C36.972 19.0765 36.972 20.9235 35.833 22.0625L33.6787 24.2168C33.1906 24.705 32.3993 24.705 31.9111 24.2168C31.423 23.7286 31.423 22.9374 31.9111 22.4492L33.1104 21.25H22.917C22.2266 21.25 21.667 20.6904 21.667 20C21.667 19.3096 22.2266 18.75 22.917 18.75H33.1104L31.9111 17.5508C31.423 17.0626 31.423 16.2714 31.9111 15.7832Z" fill="white" />
                    </svg>
                </div>
                <div className="name">
                    Akkauntdan chiqish
                </div>
                <p>
                    Siz rostdan ham akkauntdan chiqmoqchimisiz?
                </p>
                <div className="buttons">
                    <button className="bekor" onClick={() => setIsExit(false)}>
                        Bekor qilish
                    </button>
                    <button className="exit" onClick={handleExit}>
                        Chiqish
                    </button>
                </div>
            </div>
        </div>
    )
}

// import { useMutation } from "@tanstack/react-query"
// import { logOutProfileQueryFn } from "../../services/queries/queries"
// import { ClipLoader } from "react-spinners"

// const {mutateAsync, isPending} = useMutation({
//     mutationKey: ['logout'],
//     mutationFn: () => logOutProfileQueryFn(localStorage.getItem("token")),
//     onSuccess: () => {
//         setIsExit(false)
//         localStorage.setItem("isLogged", "false")
//     }
// })

{/* {!isPending ? "Chiqish" : <ClipLoader color="#12282F" />} */ }