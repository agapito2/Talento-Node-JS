import { useContext } from "react"
import { CartContext } from "./CartContext"

export const userCartContext = () => {
    return useContext(CartContext)
}