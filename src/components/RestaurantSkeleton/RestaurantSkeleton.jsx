import "./RestaurantSkeleton.scss"
import Skeleton from "react-loading-skeleton"
import "react-loading-skeleton/dist/skeleton.css"
export default function RestaurantSkeleton () {
    return (
        <div className="restaurant-skeleton">
            <Skeleton style={{margin: 0, padding: 0, display: "block", lineHeight: 1,}} borderRadius={"16px"} width={"344px"} height={"180px"} duration={1} />
            <Skeleton style={{marginLeft: 16, marginBottom: 10, display: "block", lineHeight: 1, transform: "translateY(-16px)",}} borderRadius={"6px"} width={"150px"} height={"20px"} duration={1} />
        </div>
    )
}