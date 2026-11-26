
import { useEffect } from "react"
import { useSelector } from "react-redux"
import { useAuth } from "../context/AuthContext"

import {saveCart,saveWishlist,} from "../services/userData"


function UserDataSync() {
  //USER AND USER DATA
  const { user, dataReady } = useAuth()

  const cart = useSelector((state) => state.cart.cart
  )

  const wishlist = useSelector((state) => state.wishlist.wishlist
  )

  useEffect(() => {
    if (!user || !dataReady) return
//SAVE USER CART AND WISHLIST
    const saveData = async () => {
      try {
        await Promise.all([
          saveCart(user.id, cart),
          saveWishlist(user.id, wishlist),
        ])
      } catch (error) {
        console.error("Unable to save user data:", error)
      }
    }

    saveData()
  }, [user, dataReady, cart, wishlist])

  return null
}

export default UserDataSync
