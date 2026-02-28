import { Link } from "react-router"
import "./NotFound.scss"
import Header from "../../components/Header/Header"
export default function NotFound () {
    return (
        <>
        <Header/>
        <div className="notfound">
            <h1>Hech Narsa Topilmadi !</h1>
            <Link to={"/"}>Bosh Sahifaga Qaytish !</Link>
        </div>
        </>
    )
}