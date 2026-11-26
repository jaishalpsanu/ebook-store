
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

export const adminLogin = createAsyncThunk(
    "adminAuth/login",
    async (data) => {
        try {
            const response = await axios.get(
                "http://localhost:3000/admins"
            )

            const admin = response.data.find(
                (item) =>
                    item.email === data.email &&
                    item.password === data.password
            )

            if (!admin) {
                throw new Error("Invalid email or password")
            }

            const adminData = {
                id: admin.id,
                name: admin.name,
                email: admin.email
            }

            localStorage.setItem(
                "admin",
                JSON.stringify(adminData)
            )

            return adminData

        } catch (error) {
            throw new Error(error.message || "Login failed. Check JSON Server.")
        }
    }
)

const adminAuthSlice = createSlice({
    name: "adminAuth",

    initialState: {
        admin: JSON.parse(localStorage.getItem("admin")) || null,
        loading: false,
        error: null
    },

    reducers: {
        adminLogout: (state) => {
            state.admin = null
            localStorage.removeItem("admin")
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(adminLogin.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(adminLogin.fulfilled, (state, action) => {
                state.loading = false
                state.admin = action.payload
                state.error = null
            })

            .addCase(adminLogin.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })
    }
})

export const { adminLogout } = adminAuthSlice.actions

export default adminAuthSlice.reducer
