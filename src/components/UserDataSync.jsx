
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

    saveCart(user.id, cart).catch((error) => {
      console.error("Unable to save user data:", error)
    })
  }, [user, dataReady, cart])

  useEffect(() => {
    if (!user || !dataReady) return

    saveWishlist(user.id, wishlist).catch((error) => {
      console.error("Unable to save user data:", error)
    })
  }, [user, dataReady, wishlist])

  return null
}

export default UserDataSync
