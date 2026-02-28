import "./Footer.scss"

import AppDownload from "../AppDownload/AppDownload"

import apple from "/img/apple.svg"
import playmarket from "/img/playmarket.svg"
import gallery from "/img/gallery.svg"

import telegram from "/img/telegram.svg"
import facebook from "/img/facebook.svg"
import instagram from "/img/instagram.svg"
import phone from "/img/phone.svg"
import mail from "/img/mail.svg"
import { Link } from "react-router"

export default function Footer() {
    return (
        <footer>
            <div className="footerContent">
                <div className="about">
                    <Link to={"/"}>
                        <img src="/img/yemaklogoFooter.svg" alt="" />
                    </Link>
                    <div className="text">
                        <span>Biz haqimizda</span>
                        <span>Ommaviy oferta</span>
                        <span>Bog’lanish</span>
                    </div>
                    <p>10 dan oshiq restoran, choyxona va kafelarni tanlab oson buyurtma berishingiz mumkin. Bularning barchasini telefoningizda turib bajarish mumkin</p>
                </div>
                <div className="download">
                    <AppDownload name={"App Store"} img={apple} />
                    <AppDownload name={"Google Play"} img={playmarket} />
                    <AppDownload name={"App Gallery"} img={gallery} />
                </div>
            </div>
            <div className="lastContent">
                <div className="content">
                    <div className="huquq">© Yemak Delivery 2022. Barcha huquqlar himoyalangan.</div>
                    <div className="internet">
                        <img src={telegram} alt="" />
                        <img src={facebook} alt="" />
                        <img src={instagram} alt="" />
                    </div>
                    <div className="contact">
                        <div className="number">
                            <img src={phone} alt="" />
                            +998 71 200 70 07
                        </div>
                        <div className="email">
                            <img src={mail} alt="" />
                            info@yemak.uz
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}