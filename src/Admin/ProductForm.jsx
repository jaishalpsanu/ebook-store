
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"

import {
    createProduct,
    updateProduct
} from "../features/productSlice"

import "./css/ProductForm.css"

function ProductForm({ product, onClose }) {

    const dispatch = useDispatch()

    const [formData, setFormData] = useState({
        title: "",
        author: "",
        price: "",
        category: "",
        stock: "",
        image: ""
    })

    const [loading, setLoading] = useState(false)

    // Edit product details
    useEffect(() => {
        if (product) {
            setFormData({
                title: product.title || "",
                author: product.author || "",
                price: product.price ?? "",
                category: product.category || "",
                stock: product.stock ?? "",
                image: product.image || ""
            })
        } else {
            setFormData({
                title: "",
                author: "",
                price: "",
                category: "",
                stock: "",
                image: ""
            })
        }
    }, [product])

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData({
            ...formData,
            [name]: value
        })
    }

    // Add and Update product
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (
            !formData.title.trim() ||
            !formData.author.trim() ||
            !formData.price ||
            !formData.category.trim() ||
            formData.stock === "" ||
            !formData.image.trim()
        ) {
            alert("Please fill all fields")
            return
        }
        try {
            setLoading(true)

            const productData = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock)
            }

            if (product) {
                await dispatch(
                    updateProduct({
                        id: product.id,
                        productData
                    })
                ).unwrap()

                alert("Product updated successfully!")
            } else {
                await dispatch(
                    createProduct(productData)
                ).unwrap()

                alert("Product added successfully!")
            }

            onClose()

        } catch (error) {
            alert(product? "Failed to update product": "Failed to add product")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="product-form-container">

            <div className="product-form-header">
                <div>
                    <h2>
                        {product
                            ? "✏️ Edit Product"
                            : "➕ Add New Product"}
                    </h2>

                    <p>
                        {product
                            ? "Update product details"
                            : "Enter new product details"}
                    </p>
                </div>

                <button
                    type="button"
                    className="product-form-close"
                    onClick={onClose}
                >
                    ✕
                </button>
            </div>

            <form
                className="product-form"
                onSubmit={handleSubmit}
            >

                <label>Product Name</label>
                <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    required
                />

                <label>Author Name</label>
                <input
                    type="text"
                    name="author"
                    value={formData.author}
                    onChange={handleChange}
                    placeholder="Enter author name"
                    required
                />

                <label>Price</label>
                <input
                    type="number"
                    name="price"
                    min="0.01"
                    step="0.01"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    required
                />

                <label>Category</label>
                <input
                    type="text"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Enter category"
                    required
                />

                <label>Stock</label>
                <input
                    type="number"
                    name="stock"
                    min="0"
                    step="1"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="Enter stock quantity"
                    required
                />

                <label>Image URL</label>
                <input
                    type="url"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Enter image URL"
                    required
                />

                <div className="product-form-actions">

                    <button
                        type="button"
                        className="form-cancel-btn"
                        onClick={onClose}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="form-submit-btn"
                        disabled={loading}
                    >
                        {loading
                            ? "Please wait..."
                            : product
                                ? "Update Product"
                                : "Add Product"}
                    </button>

                </div>

            </form>

        </div>
    )
}

export default ProductForm
