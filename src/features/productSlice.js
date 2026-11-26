
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"

import {
    getProducts,
    addProduct,
    editProduct,
    deleteProduct
} from "../services/productService"


// Fetch products
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        return await getProducts()
    }
)


// Add product
export const createProduct = createAsyncThunk(
    "products/createProduct",
    async (productData) => {
        return await addProduct(productData)
    }
)


// Edit product
export const updateProduct = createAsyncThunk(
    "products/updateProduct",
    async ({ id, productData }) => {
        return await editProduct(id, productData)
    }
)


// Soft Delete Product
export const removeProduct = createAsyncThunk(
    "products/removeProduct",
    async (id) => {
        return await editProduct(id, { isDeleted: true })
    }
)


// Permanently Delete Product
export const permanentDeleteProduct = createAsyncThunk(
    "products/permanentDeleteProduct",
    async (id) => {
        await deleteProduct(id)
        return id
    }
)


const productSlice = createSlice({
    name: "products",

    initialState: {
        items: [],
        loading: false,
        error: null,
    },

    reducers: {},

    extraReducers: (builder) => {
        builder

            // Fetch
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
                state.error = null
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.items = action.payload
            })

            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.error.message
            })


            // Add
            .addCase(createProduct.fulfilled, (state, action) => {
                state.items.push(action.payload)
            })


            // Edit / Restore
            .addCase(updateProduct.fulfilled, (state, action) => {
                const index = state.items.findIndex(
                    (item) => item.id === action.payload.id
                )

                if (index !== -1) {
                    state.items[index] = action.payload
                }
            })


            // Soft Delete
            .addCase(removeProduct.fulfilled, (state, action) => {
                const index = state.items.findIndex(
                    (item) => item.id === action.payload.id
                )

                if (index !== -1) {
                    state.items[index] = action.payload
                }
            })


            // Permanent Delete
            .addCase(permanentDeleteProduct.fulfilled, (state, action) => {
                state.items = state.items.filter(
                    (item) => item.id !== action.payload
                )
            })
    },
})

export default productSlice.reducer
