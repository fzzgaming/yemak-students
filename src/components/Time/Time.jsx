import "./Time.scss"

import { useState, useEffect } from "react"

export default function Time({ setDay, setTime, setIsTime, isTime }) {

    useEffect(() => {
        document.body.style.overflow = isTime ? "hidden" : "auto"
        return () => {
            document.body.style.overflow = "auto"
        }
    }, [isTime])

    const [inputDay, setInputDay] = useState("Bugun")
    const [inputTime, setInputTime] = useState("hozir")

    const [isDay, setIsDay] = useState(false)
    const [isTimeSelect, setIsTimeSelect] = useState(false)

    function handleSave() {
        setDay(inputDay)
        setTime(inputTime)
        setIsTime(false)
    }

    const disabled = !(inputDay && inputTime)

    return (
        <div className="timeModal" onClick={(e) => {
            e.stopPropagation()
            if (e.target === e.currentTarget) {
                setIsTime(false)
            }
        }}>
            <div className="content">
                <div className="head">
                    Yetkazib berish vaqti
                    <button className="close" onClick={() => {
                        setIsTime(false)
                        setInputDay("")
                        setInputTime("")
                    }}>
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M18.9503 9.05029L9.05078 18.9498M18.9503 18.9497L9.05078 9.05023" stroke="#5A696E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </button>
                </div>
                <div className="main">
                    <div className="selectors">
                        <div className="day">
                            <span>Kunni tanlang</span>
                            <div className="selection" onClick={() => setIsDay(!isDay)}>
                                <div className="value">
                                    {inputDay}
                                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7 10.5L12 14.5L17 10.5" stroke="#28303F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                {isDay && (
                                    <div className="values">
                                        <div className="option" onClick={(e) => setInputDay(e.target.textContent)}>
                                            Bugun
                                            {"Bugun" === inputDay && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5018 6.44254C19.8096 6.71963 19.8346 7.19385 19.5575 7.50173L11.8199 16.0991C10.8454 17.1819 9.19549 17.3168 8.05793 16.4068L4.53151 13.5857C4.20806 13.3269 4.15562 12.8549 4.41438 12.5315C4.67313 12.208 5.1451 12.1556 5.46855 12.4144L8.99497 15.2355C9.51204 15.6492 10.262 15.5878 10.705 15.0956L18.4426 6.49828C18.7197 6.1904 19.1939 6.16544 19.5018 6.44254Z" fill="#15CC69" />
                                            </svg>
                                            }
                                        </div>
                                        <div className="option" onClick={(e) => setInputDay(e.target.textContent)}>
                                            Ertaga
                                            {"Ertaga" === inputDay && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5018 6.44254C19.8096 6.71963 19.8346 7.19385 19.5575 7.50173L11.8199 16.0991C10.8454 17.1819 9.19549 17.3168 8.05793 16.4068L4.53151 13.5857C4.20806 13.3269 4.15562 12.8549 4.41438 12.5315C4.67313 12.208 5.1451 12.1556 5.46855 12.4144L8.99497 15.2355C9.51204 15.6492 10.262 15.5878 10.705 15.0956L18.4426 6.49828C18.7197 6.1904 19.1939 6.16544 19.5018 6.44254Z" fill="#15CC69" />
                                            </svg>
                                            }
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="time">
                            <span>Vaqtni tanlang</span>
                            <div className="selection" onClick={() => setIsTimeSelect(!isTimeSelect)}>
                                <div className="value">
                                    {inputTime}
                                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M7 10.5L12 14.5L17 10.5" stroke="#28303F" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </div>
                                {isTimeSelect && (
                                    <div className="values">
                                        <div className="option" onClick={(e) => setInputTime(e.target.textContent)}>
                                            15:50 - 16:10
                                            {"15:50 - 16:10" === inputDay && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5018 6.44254C19.8096 6.71963 19.8346 7.19385 19.5575 7.50173L11.8199 16.0991C10.8454 17.1819 9.19549 17.3168 8.05793 16.4068L4.53151 13.5857C4.20806 13.3269 4.15562 12.8549 4.41438 12.5315C4.67313 12.208 5.1451 12.1556 5.46855 12.4144L8.99497 15.2355C9.51204 15.6492 10.262 15.5878 10.705 15.0956L18.4426 6.49828C18.7197 6.1904 19.1939 6.16544 19.5018 6.44254Z" fill="#15CC69" />
                                            </svg>
                                            }
                                        </div>
                                        <div className="option" onClick={(e) => setInputTime(e.target.textContent)}>
                                            16:20 - 16:40
                                            {"16:20 - 16:40" === inputDay && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path fill-rule="evenodd" clip-rule="evenodd" d="M19.5018 6.44254C19.8096 6.71963 19.8346 7.19385 19.5575 7.50173L11.8199 16.0991C10.8454 17.1819 9.19549 17.3168 8.05793 16.4068L4.53151 13.5857C4.20806 13.3269 4.15562 12.8549 4.41438 12.5315C4.67313 12.208 5.1451 12.1556 5.46855 12.4144L8.99497 15.2355C9.51204 15.6492 10.262 15.5878 10.705 15.0956L18.4426 6.49828C18.7197 6.1904 19.1939 6.16544 19.5018 6.44254Z" fill="#15CC69" />
                                            </svg>
                                            }
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <button className="save" onClick={handleSave} disabled={disabled}>Saqlash</button>
                </div>
            </div>
        </div>
    )
}