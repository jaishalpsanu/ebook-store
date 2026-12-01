
import { useEffect, useMemo, useState } from "react"
import { useSelector, useDispatch } from "react-redux"

import {
    fetchProducts,
    removeProduct
} from "../features/productSlice"

import ProductForm from "./ProductForm"

import "./css/ProductsManage.css"

function ProductsManage() {

    const dispatch = useDispatch()


    const products = useSelector((state) => state.products.items)
    const loading = useSelector((state) => state.products.loading)
    const error = useSelector((state) => state.products.error)


    const activeProducts = useMemo(
        () => products.filter((product) => !product.isDeleted),
        [products]
    )

    const [showForm, setShowForm] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)

    const [search, setSearch] = useState("")
    const [currentPage, setCurrentPage] = useState(1)

    const productsPerPage = 7

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])


    const handleAdd = () => {
        setSelectedProduct(null)
        setShowForm(true)
    }

    //  Edit Form
    const handleEdit = (product) => {
        setSelectedProduct(product)
        setShowForm(true)
    }

    // Close Form
    const handleClose = () => {
        setShowForm(false)
        setSelectedProduct(null)
    }

    // Search
    const filteredProducts = useMemo(
        () =>
            activeProducts.filter((product) =>
                (product.title || "")
                    .toLowerCase()
                    .includes(search.toLowerCase())
            ),
        [activeProducts, search]
    )

    // Pagination

    const totalPages = Math.ceil(filteredProducts.length / productsPerPage)

    const firstIndex = (currentPage - 1) * productsPerPage

    const currentProducts = useMemo(
        () => filteredProducts.slice(firstIndex, firstIndex + productsPerPage),
        [filteredProducts, firstIndex]
    )

    // Delete
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        )

        if (!confirmDelete) return

        try {
            await dispatch(removeProduct(id)).unwrap()

            alert("Product deleted successfully!")

            if (currentProducts.length === 1 && currentPage > 1) {
                setCurrentPage(currentPage - 1)
            }

        } catch {
            alert("Failed to delete product")
        }
    }

    return (
        <div className="products-page">

            <div className="products-header">

                <div>
                    <h1>📦 Products Management</h1>
                    <p>Manage and organize your products</p>
                </div>

                {!showForm && (
                    <button
                        className="add-btn"
                        onClick={handleAdd}
                    >
                        + Add Product
                    </button>
                )}

            </div>


            {/* Same form for Add and Edit */}

            {showForm ? (

                <ProductForm
                    product={selectedProduct}
                    onClose={handleClose}
                />

            ) : (

                <>

                    <div className="products-toolbar">

                        <input
                            type="text"
                            className="search-input"
                            placeholder="🔍 Search products..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setCurrentPage(1)
                            }}
                        />

                        <span className="product-count">
                            {filteredProducts.length} Products
                        </span>

                    </div>


                    {loading && (
                        <p className="product-message">
                            Loading products...
                        </p>
                    )}

                    {error && (
                        <p className="product-error">
                            {error}
                        </p>
                    )}


                    {!loading && !error && (

                        <>

                            <div className="product-table-container">

                                <div className="product-table">

                                    <div className="product-row table-header">
                                        <span>Product ID</span>
                                        <span>Image</span>
                                        <span>Product Name</span>
                                        <span>Status</span>
                                        <span>Price</span>
                                        <span>Actions</span>
                                    </div>


                                    {currentProducts.map((product) => (

                                        <div
                                            className="product-row"
                                            key={product.id}
                                        >

                                            <span>#{product.id}</span>

                                            <img
                                                src={product.image}
                                                alt={product.title}
                                                className="product-image"
                                            />

                                            <span className="product-title">
                                                {product.title}
                                            </span>

                                            <span>
                                                <span className="status-badge">
                                                    Active
                                                </span>
                                            </span>

                                            <span className="product-price">
                                                ₹{product.price}
                                            </span>

                                            <div className="actions">

                                                <button
                                                    className="edit-btn"
                                                    onClick={() => handleEdit(product)}
                                                >
                                                    ✏️ Edit
                                                </button>

                                                <button
                                                    className="delete-btn"
                                                    onClick={() => handleDelete(product.id)}
                                                >
                                                    🗑 Delete
                                                </button>

                                            </div>

                                        </div>

                                    ))}


                                    {filteredProducts.length === 0 && (
                                        <div className="no-products">
                                            No products found
                                        </div>
                                    )}

                                </div>

                            </div>


                            {/* Pagination */}

                            {totalPages > 1 && (

                                <div className="pagination">

                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() =>
                                            setCurrentPage(currentPage - 1)
                                        }
                                    >
                                        Previous
                                    </button>

                                    <span>
                                        Page {currentPage} of {totalPages}
                                    </span>

                                    <button
                                        disabled={currentPage === totalPages}
                                        onClick={() =>
                                            setCurrentPage(currentPage + 1)
                                        }
                                    >
                                        Next
                                    </button>

                                </div>

                            )}

                        </>

                    )}

                </>

            )}

        </div>
    )
}

export default ProductsManage
