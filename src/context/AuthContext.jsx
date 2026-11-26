
import { createContext,useContext, useEffect, useState,} from "react"

import { useDispatch } from "react-redux"

import { setUser, logoutUser } from "../features/authSlice"
import { setCart } from "../features/cartSlice"
import { setWishlist } from "../features/wishlistSlice"

import { getUsers, registerUser } from "../services/userService"
import { getUserData } from "../services/userData"


const AuthContext = createContext()

export function AuthProvider({ children }) {
  const dispatch = useDispatch()

  //CURRENT USER, CHANGING USER
  const [user, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem("user")

    return savedUser ? JSON.parse(savedUser) : null
  })


  //LOADING AND USER DATA LOADING
  const [loading, setLoading] = useState(true)
  const [dataReady, setDataReady] = useState(false)

  useEffect(() => {
    const loadData = async () => {
      if (!user) {
        setLoading(false)
        setDataReady(false)
        return
      }

      try {
        const data = await getUserData(user.id)

        dispatch(setCart(data.cart))
        dispatch(setWishlist(data.wishlist))

        setDataReady(true)
      } catch (error) {
        console.error("User data loading failed:", error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [user, dispatch])

  //LOGIN FUNCTION
  const login = async (email, password) => {
    setLoading(true)

    try {
      const users = await getUsers()

      const foundUser = users.find(
        (item) => item.email === email
      )

      if (!foundUser) {
        throw new Error("Invalid email check another email")
      }
      const checkPass=foundUser.password===password
      if(!checkPass){
        throw new Error("Wrong password, try again")
      }

        // Check user status
        if (foundUser.status === "Blocked") {
            throw new Error("Your account is blocked")
        }

      setCurrentUser(foundUser)
      dispatch(setUser(foundUser))
//TAKE USER CART AND WISHLIST
      const data = await getUserData(foundUser.id)

      dispatch(setCart(data.cart))
      dispatch(setWishlist(data.wishlist))

      setDataReady(true)

      return foundUser
    } finally {
      setLoading(false)
    }
  }
//REGISTER FUNCTION
  const register = async (name, email, password) => {
    const users = await getUsers()

    const existingUser = users.find(
      (item) => item.email === email
    )

    if (existingUser) {
      throw new Error("Email already exists")
    }

    const newUser = await registerUser({
      name,
      email,
      password,
    })

    return newUser;
  }

  //LOGOUT FUNCTION 
  const logout = () => {
    setCurrentUser(null)
    setDataReady(false)

    dispatch(logoutUser())
    dispatch(setCart([]))
    dispatch(setWishlist([]))
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        dataReady,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
