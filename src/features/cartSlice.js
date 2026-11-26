
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  cart: [],
}

const cartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {
    addToCart: (state, action) => {
      const book = action.payload

      if (Number(book.stock) <= 0) return

      const existingBook = state.cart.find(
        (item) => item.id === book.id
      )

      if (existingBook) {
        if (existingBook.quantity < Number(book.stock)) {
          existingBook.quantity += 1
        }
      } else {
        state.cart.push({
          ...book,
          quantity: 1,
        })
      }
    },

    increaseQuantity: (state, action) => {
      const book = state.cart.find(
        (item) => item.id === action.payload
      )

      if (book && book.quantity < Number(book.stock)) {
        book.quantity += 1;
      }
    },

    decreaseQuantity: (state, action) => {
      const book = state.cart.find(
        (item) => item.id === action.payload
      )

      if (book && book.quantity > 1) {
        book.quantity -= 1;
      }
    },

    removeFromCart: (state, action) => {
      state.cart = state.cart.filter(
        (item) => item.id !== action.payload
      )
    },

    setCart: (state, action) => {
      state.cart = action.payload || [];
    },

    clearCart: (state) => {
      state.cart = [];
    },
  },
})

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  setCart,
  clearCart,
} = cartSlice.actions

export default cartSlice.reducer
