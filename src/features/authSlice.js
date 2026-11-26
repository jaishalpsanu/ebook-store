
import { createSlice } from "@reduxjs/toolkit"

const savedUser = localStorage.getItem("user")
  
const initialState = {
  user: savedUser ? JSON.parse(savedUser) : null,
  loading: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    setUser: (state, action) => {
      state.user = action.payload

      if (action.payload) {
        localStorage.setItem("user", JSON.stringify(action.payload))
      } else {
        localStorage.removeItem("user")
      }
    },

    setLoading: (state, action) => {
      state.loading = action.payload
    },

    logoutUser: (state) => {
      state.user = null
      localStorage.removeItem("user")
    },
  },
})

export const {
  setUser,
  setLoading,
  logoutUser,
} = authSlice.actions

export default authSlice.reducer
