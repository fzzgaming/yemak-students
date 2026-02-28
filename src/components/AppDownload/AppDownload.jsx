import "./AppDownload.scss"
export default function AppDownload ({img, name}) {
    return (
        <div className="app">
            <img src={img} alt="" />
            <div className="text">
                <div className="yuklab">Yuklab oling</div>
                <div className="name">{name}</div>
            </div>
        </div>
    )
}