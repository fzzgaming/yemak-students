import Section from "../Section/Section"
import "./Header.scss"
import yemaklogo from "/img/yemaklogo.svg"
import buyurtmalar from "/img/buyurtmalar.svg"
import savatcha from "/img/savatcha.svg"
import { Link } from "react-router"
import Aos from "aos"
import "aos/dist/aos.css"
import { useEffect, useState, useRef } from "react"
import PhoneNumber from "../../LoginModals/PhoneNumber/PhoneNumber"
import ProfileDown from "../ProfileDown/ProfileDown"
export default function Header() {
    useEffect(() => {
        Aos.init({
            duration: 1000,
            once: true
        })
    }, [])

    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const dropdownRef = useRef(null)
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setIsMenuOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)

        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    useEffect(() => {
        const resize = () => {
            if (window.innerWidth > 990) {
                setIsMenuOpen(false)
            }
        }
        window.addEventListener("resize", resize)
        return () => window.removeEventListener("resize", resize)
    }, [])

    const [isModal, setIsModal] = useState(false)

    useEffect(() => {
        if (isModal) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = "auto"
        }
    }, [isModal])
    const [isLogged, setIsLogged] = useState(localStorage.getItem("isLogged") === "true")
    const phoneNumber = `+998 ${localStorage.getItem("phoneNumber")?.slice(0, 2)} ${localStorage.getItem("phoneNumber")?.slice(2, 5)} ${localStorage.getItem("phoneNumber")?.slice(5, 7)} ${localStorage.getItem("phoneNumber")?.slice(7)}`
    const [ism, setIsm] = useState(localStorage.getItem("ism") || "")
    const [familiya, setFamiliya] = useState(localStorage.getItem("familiya") || "")
    const [fullname, setFullname] = useState("")
    const [gender, setGender] = useState(localStorage.getItem("gender") || "")
    useEffect(() => {
        const formattedFullname = `${familiya} ${ism}`.trim()
        setFullname(formattedFullname.length > 12 ? `${formattedFullname.slice(0, 12)}...` : formattedFullname)
    }, [ism, familiya])

    const [isDrop, setIsDrop] = useState(false)

    return (
        <div data-aos="fade-down" className="header">
            <header>
                <div className="logoAndSearch">
                    <Link to={"/"}>
                        <img src={yemaklogo} alt="" />
                    </Link>
                    <button className="search">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <g clipPath="url(#clip0_8475_1419)">
                                <path d="M15.4167 15.4167L18.3334 18.3333M17.5 9.58332C17.5 5.21107 13.9556 1.66666 9.58335 1.66666C5.2111 1.66666 1.66669 5.21107 1.66669 9.58332C1.66669 13.9556 5.2111 17.5 9.58335 17.5C13.9556 17.5 17.5 13.9556 17.5 9.58332Z" stroke="#B0B7BA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </g>
                            <defs>
                                <clipPath id="clip0_8475_1419">
                                    <rect width="20" height="20" fill="white" />
                                </clipPath>
                            </defs>
                        </svg>
                        <span>Izlash</span>
                        <div className="izlash">Izlash</div>
                    </button>
                </div>
                <div className="sections">
                    <div className="section">
                        <div className="justen">
                            <img src={buyurtmalar} alt="" />
                            <span>Buyurtmalar</span>
                        </div>
                        <div className="line"></div>
                    </div>
                    <Link to={"/savatcha"}>
                        <Section img={savatcha} text={"savatcha"} />
                    </Link>
                    {!isLogged ? (
                        <button className="kirish" onClick={() => {
                            setIsModal(true)
                        }}>
                            <img src="/img/kirish.svg" alt="" />
                            Kirish
                        </button>
                    ) : (
                        <div className="profileContent">
                            <div className="profile" onClick={(e) => {
                                setIsDrop(!isDrop)
                                e.stopPropagation()
                            }}>
                                <div className="about">
                                    <div className="name">{fullname}</div>
                                    <div className="phoneNumber">
                                        {phoneNumber}
                                    </div>
                                </div>
                            </div>
                            {isDrop && <ProfileDown setIsLogged={setIsLogged} setFamiliya={setFamiliya} setGender={setGender} setIsm={setIsm} setIsDrop={setIsDrop} displayName={fullname} phoneNumber={phoneNumber} />}
                        </div>
                    )}
                </div>
                <div ref={dropdownRef} className="menuDropdown">
                    <button className="menu" onClick={() => setIsMenuOpen(prev => !prev)}>
                        <img width={"32px"} height={"32px"} src="/img/menu.svg" alt="" />
                    </button>
                    {isDrop && <ProfileDown setIsLogged={setIsLogged} setFamiliya={setFamiliya} setGender={setGender} setIsm={setIsm} setIsDrop={setIsDrop} displayName={fullname} phoneNumber={phoneNumber} />}
                    {isMenuOpen && (
                        <ul className="dropdown">
                            {!isLogged && (
                                <li onClick={() => {
                                    setIsModal(true)
                                }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14 8V6C14 4.89543 13.1046 4 12 4H5C3.89543 4 3 4.89543 3 6V18C3 19.1046 3.89543 20 5 20H12C13.1046 20 14 19.1046 14 18V16" stroke="#B0B7BA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M20 13C20.5523 13 21 12.5523 21 12C21 11.4477 20.5523 11 20 11V13ZM7 12L6.29289 11.2929C6.0069 11.5789 5.92134 12.009 6.07612 12.3827C6.2309 12.7564 6.59554 13 7 13V12ZM10.7071 9.70711C11.0976 9.31658 11.0976 8.68342 10.7071 8.29289C10.3166 7.90237 9.68342 7.90237 9.29289 8.29289L10.7071 9.70711ZM9.29289 15.7071C9.68342 16.0976 10.3166 16.0976 10.7071 15.7071C11.0976 15.3166 11.0976 14.6834 10.7071 14.2929L9.29289 15.7071ZM7.70711 11.2929C7.31658 10.9024 6.68342 10.9024 6.29289 11.2929C5.90237 11.6834 5.90237 12.3166 6.29289 12.7071L7.70711 11.2929ZM20 12V11H7V12V13H20V12ZM7 12L7.70711 12.7071L10.7071 9.70711L10 9L9.29289 8.29289L6.29289 11.2929L7 12ZM10 15L10.7071 14.2929L7.70711 11.2929L7 12L6.29289 12.7071L9.29289 15.7071L10 15Z" fill="#B0B7BA" />
                                    </svg>
                                    Kirish
                                </li>
                            )}
                            {isLogged && (
                                <li onClick={(e) => {
                                    setIsDrop(!isDrop)
                                    e.stopPropagation()
                                    setIsMenuOpen(false)
                                }}>
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <ellipse cx="9.99984" cy="14.5833" rx="5.83333" ry="2.91667" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                        <ellipse cx="9.99984" cy="5.83333" rx="3.33333" ry="3.33333" stroke="#B0B7BA" strokeWidth="1.6" strokeLinejoin="round" />
                                    </svg>
                                    Profil
                                </li>
                            )}
                            <li>
                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clipPath="url(#clip0_8475_1419)">
                                        <path d="M15.4167 15.4167L18.3334 18.3333M17.5 9.58332C17.5 5.21107 13.9556 1.66666 9.58335 1.66666C5.2111 1.66666 1.66669 5.21107 1.66669 9.58332C1.66669 13.9556 5.2111 17.5 9.58335 17.5C13.9556 17.5 17.5 13.9556 17.5 9.58332Z" stroke="#B0B7BA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_8475_1419">
                                            <rect width="20" height="20" fill="white" />
                                        </clipPath>
                                    </defs>
                                </svg>
                                Izlash
                            </li>
                            <li>
                                <div>
                                    <img src={buyurtmalar} alt="" />
                                    Buyurtmalar
                                </div>
                            </li>
                            <Link to={"/savatcha"}>
                                <li>
                                    <div>
                                        <img src={savatcha} alt="" />
                                        Savatcha
                                    </div>
                                </li>
                            </Link>
                        </ul>
                    )}
                </div>
            </header>
            {isModal && <PhoneNumber setIsLogged={setIsLogged} setFamiliya={setFamiliya} setGender={setGender} setIsm={setIsm} setIsModal={setIsModal} isModal={isModal} />}
        </div>
    )
}