
import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  wishlist: [],
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,

  reducers: {
    toggleWishlist: (state, action) => {
      const book = action.payload

      const exists = state.wishlist.find(
        (item) => item.id === book.id
      )

      if (exists) {
        state.wishlist = state.wishlist.filter(
          (item) => item.id !== book.id
        )
      } else {
        state.wishlist.push(book)
      }
    },

    setWishlist: (state, action) => {
      state.wishlist = action.payload || [];
    },

    clearWishlist: (state) => {
      state.wishlist = []
    },
  },
});

export const {
  toggleWishlist,
  setWishlist,
  clearWishlist,
} = wishlistSlice.actions;

export default wishlistSlice.reducer
