
import { useEffect, useMemo } from "react"
import { useSelector, useDispatch } from "react-redux"

import {fetchProducts,updateProduct,permanentDeleteProduct} from "../features/productSlice"

import "./css/ArchiveProducts.css"

function ArchiveProducts() {

    const dispatch = useDispatch()

    const products = useSelector((state) => state.products.items)

    const archivedProducts = useMemo(
        () => products.filter((product) => product.isDeleted),
        [products]
    )

    useEffect(() => {
        dispatch(fetchProducts())
    }, [dispatch])

    const handleRestore = (product) => {
        dispatch(updateProduct({
            id: product.id,
            productData: { isDeleted: false }
        }))
    }

    const handlePermanentDelete = (id) => {

        dispatch(permanentDeleteProduct(id))
    }

    return (
        <div className="archive-page">

            <div className="archive-header">
                <div>
                    <h1>Archived Products</h1>
                    <p>Manage your deleted products</p>
                </div>

                <span className="archive-count">
                    {archivedProducts.length} Archived
                </span>
            </div>

            <div className="archive-container">

                {archivedProducts.map((product) => (

                    <div className="archive-card" key={product.id}>

                        <img
                            src={product.image}
                            alt={product.title}
                            className="archive-image"
                        />

                        <div className="archive-info">
                            <h3>{product.title}</h3>
                            <p>₹{product.price}</p>
                            <span className="archive-status">
                                Archived
                            </span>
                        </div>

                        <div className="archive-actions">

                            <button
                                className="restore-btn"
                                onClick={() => handleRestore(product)}
                            >
                                ↩ Restore
                            </button>

                            <button
                                className="permanent-delete-btn"
                                onClick={() => handlePermanentDelete(product.id)}
                            >
                                🗑 Delete Permanently
                            </button>

                        </div>

                    </div>

                ))}

                {archivedProducts.length === 0 && (
                    <div className="archive-empty">
                        <h2>No Archived Products</h2>
                        <p>Deleted products will appear here.</p>
                    </div>
                )}

            </div>

        </div>
    )
}

export default ArchiveProducts
