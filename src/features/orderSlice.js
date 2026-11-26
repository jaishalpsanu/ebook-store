
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { getOrders, createOrder, changeOrderStatus } from "../services/orderService"
import axios from "axios"

export const fetchOrders = createAsyncThunk(
  "orders/fetchOrders",
  async (userId) => {
    return await getOrders(userId)
  }
)

export const placeOrder = createAsyncThunk(
  "orders/placeOrder",
  async (orderData) => {
    return await createOrder(orderData)
  }
)

export const AllOrders = createAsyncThunk(
  "orders/AllOrders",
  async () => {
    const res = await axios.get("http://localhost:3000/orders")
    return res.data
  }
)
export const updateOrderStatus = createAsyncThunk(
  "orders/updateOrderStatus",
  async ({ id, status }) => {
    return await changeOrderStatus(id, status)
  }
)

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    items: [],
    loading: false,
    error: null,
  },

  reducers: {
    clearOrders: (state) => {
      state.items = []
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })

      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })

      .addCase(placeOrder.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false
        state.items.unshift(action.payload)
      })

      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(AllOrders.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(AllOrders.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })

      .addCase(AllOrders.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(updateOrderStatus.pending, (state) => {
        state.loading = true
        state.error = null
      })

      .addCase(updateOrderStatus.fulfilled, (state, action) => {
        state.loading = false

        const index = state.items.findIndex(
          (order) => order.id === action.payload.id
        )

        if (index !== -1) {
          state.items[index] = action.payload
        }
      })

      .addCase(updateOrderStatus.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { clearOrders } = orderSlice.actions

export default orderSlice.reducer
