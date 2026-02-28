import "./Section.scss"

export default function Section ( {img, text} ) {
    return (
        <div className="section">
            <div className="just">
                <img src={img} alt="" />
                <span>{text}</span>
            </div>
            <div className="line" style={{marginRight:"10px"}}></div>
        </div>
    )
}