import { FadeLoader } from "react-spinners"
import "./LoadingModal.scss"
import { useEffect } from "react";
export default function LoadingModal ( {isLoading} ) {
    useEffect(() => {
        if (isLoading) {
          document.body.style.overflow = "hidden"
        } else {
          document.body.style.overflow = "auto"
        }
        return () => {
          document.body.style.overflow = "auto"
        }
      }, [isLoading])
      if (!isLoading) return null
    return (
        <div className="loadingModal">
            <div className="text">Loading</div>
            <FadeLoader color="#EDC843"/>
        </div>
    )
}