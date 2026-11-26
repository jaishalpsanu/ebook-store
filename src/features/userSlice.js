import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import {
    getUsers,
    changeUserStatus
} from "../services/userService"

// Fetch all users
export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async () => {
        return await getUsers()
    }
)

// Update user status
export const updateUserStatus = createAsyncThunk(
    "users/updateUserStatus",
    async ({ id, status }) => {
        return await changeUserStatus(id, status)
    }
)

const userSlice = createSlice({
    name: "users",

    initialState: {
        items: [],
        loading: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch users
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })

            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })

            // Update status
            .addCase(updateUserStatus.fulfilled, (state, action) => {
                const index = state.items.findIndex(
                    (user) =>
                        String(user.id) === String(action.payload.id)
                )

                if (index !== -1) {
                    state.items[index] = action.payload
                }
            })

            .addCase(updateUserStatus.rejected, (state, action) => {
                state.error = action.error.message
            })
    }
})

export default userSlice.reducer