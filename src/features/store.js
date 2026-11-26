
import { configureStore } from "@reduxjs/toolkit"

import productReducer from "./productSlice"
import cartReducer from "./cartSlice"
import wishlistReducer from "./wishlistSlice"
import authReducer from "./authSlice"
import orderReducer from "./orderSlice"
import userReducer from "./userSlice"
import adminAuthReducer from "./adminAuthSlice"

const store = configureStore({
  reducer: {
    products: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    auth: authReducer,
    orders: orderReducer,
    users: userReducer,
    adminAuth: adminAuthReducer,
  },
})

export default store
