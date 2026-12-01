
import { useEffect, useMemo, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import axios from "axios"

import { AllOrders, updateOrderStatus } from "../features/orderSlice"
import OrderDetails from "./OrderDetails"

import "./css/OrdersManage.css"

function OrdersManage() {

    const dispatch = useDispatch()

    const { items, loading, error } = useSelector(
        (state) => state.orders
    )

    const [users, setUsers] = useState([])
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedOrder, setSelectedOrder] = useState(null)

    const ordersPerPage = 5

    // FETCH ORDERS AND USERS

    useEffect(() => {
        dispatch(AllOrders())
        fetchUsers()
    }, [dispatch])

    const fetchUsers = async () => {
        try {
            const res = await axios.get("http://localhost:3000/users")
            setUsers(res.data)
        } catch (error) {
            console.log(error.message)
        }
    }

    // UPDATE ORDER STATUS

    const handleStatusChange = (id, status) => {
        dispatch(updateOrderStatus({ id, status }))
    }

    // GET USER EMAIL

    const getUserEmail = (order) => {

        if (order.email ) {
            return order.email 
        }

        const user = users.find(
            (user) => String(user.id) === String(order.userId)
        )

        return user ? user.email : "Email not found"
    }

    // ORDER COUNTS

    const totalOrders = items.length

    const orderCounts = useMemo(
        () =>
            items.reduce(
                (counts, order) => {
                    const status = order.status?.toLowerCase()

                    if (status === "pending") counts.pending += 1
                    if (status === "processing") counts.processing += 1
                    if (status === "shipped") counts.shipped += 1
                    if (status === "delivered") counts.delivered += 1
                    if (status === "cancelled") counts.cancelled += 1

                    return counts
                },
                {
                    pending: 0,
                    processing: 0,
                    shipped: 0,
                    delivered: 0,
                    cancelled: 0,
                }
            ),
        [items]
    )

    // PAGINATION

    const totalPages = Math.ceil(items.length / ordersPerPage)

    const startIndex = (currentPage - 1) * ordersPerPage

    const currentOrders = useMemo(
        () => items.slice(startIndex, startIndex + ordersPerPage),
        [items, startIndex]
    )

    return (
        <div className="orders-container">

            {/* HEADING */}

            <div className="orders-heading">
                <h2>Orders Management</h2>
                <p>Manage and track customer orders</p>
            </div>

            {/* SUMMARY CARDS */}

            <div className="orders-summary">

                <div className="summary-card total-card">
                    <div className="summary-icon">▤</div>
                    <p>Total Orders</p>
                    <h2>{totalOrders}</h2>
                </div>

                <div className="summary-card pending-card">
                    <div className="summary-icon">◷</div>
                    <p>Pending Orders</p>
                    <h2>{orderCounts.pending}</h2>
                </div>

                <div className="summary-card processing-card">
                    <div className="summary-icon">⚙</div>
                    <p>Processing Orders</p>
                    <h2>{orderCounts.processing}</h2>
                </div>

                <div className="summary-card shipped-card">
                    <div className="summary-icon">➤</div>
                    <p>Shipped Orders</p>
                    <h2>{orderCounts.shipped}</h2>
                </div>

                <div className="summary-card delivered-card">
                    <div className="summary-icon">✓</div>
                    <p>Delivered Orders</p>
                    <h2>{orderCounts.delivered}</h2>
                </div>

                <div className="summary-card cancelled-card">
                    <div className="summary-icon">✕</div>
                    <p>Cancelled Orders</p>
                    <h2>{orderCounts.cancelled}</h2>
                </div>

            </div>

            {/* LOADING */}

            {loading && (
                <p className="orders-message">Loading orders...</p>
            )}

            {/* ERROR */}

            {error && (
                <p className="orders-error">{error}</p>
            )}

            {/* NO ORDERS */}

            {!loading && !error && items.length === 0 && (
                <p className="orders-message">No orders found</p>
            )}

            {/* ORDERS TABLE */}

            {!loading && !error && items.length > 0 && (

                <div className="orders-table-wrapper">

                    <table className="orders-table">

                        <thead>
                            <tr>
                                <th>Order ID</th>
                                <th>User Email</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>View</th>
                            </tr>
                        </thead>

                        <tbody>

                            {currentOrders.map((order) => (

                                <tr key={order.id}>

                                    <td className="order-id">
                                        #{order.id}
                                    </td>

                                    <td className="order-email">
                                        {getUserEmail(order)}
                                    </td>

                                    <td className="order-total">
                                        ₹{order.total}
                                    </td>

                                    <td>
                                        <select
                                            className={`order-status ${order.status?.toLowerCase()}`}
                                            value={order.status}
                                            onChange={(e) =>
                                                handleStatusChange(
                                                    order.id,
                                                    e.target.value
                                                )
                                            }
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Processing">Processing</option>
                                            <option value="Shipped">Shipped</option>
                                            <option value="Delivered">Delivered</option>
                                            <option value="Cancelled">Cancelled</option>
                                        </select>
                                    </td>

                                    <td>
                                        <button
                                            className="view-order-btn"
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            View
                                        </button>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                    {/* PAGINATION */}

                    <div className="orders-pagination">

                        <p>
                            Showing {startIndex + 1} to{" "}
                            {Math.min(
                                startIndex + ordersPerPage,
                                items.length
                            )}{" "}
                            of {items.length} orders
                        </p>

                        <div className="orders-pagination-buttons">

                            <button
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage(currentPage - 1)}
                            >
                                Previous
                            </button>

                            <span>
                                {currentPage} / {totalPages}
                            </span>

                            <button
                                disabled={currentPage === totalPages}
                                onClick={() => setCurrentPage(currentPage + 1)}
                            >
                                Next
                            </button>

                        </div>

                    </div>

                </div>
            )}

            {/* ORDER DETAILS POPUP */}

            {selectedOrder && (
                <OrderDetails
                    order={selectedOrder}
                    email={getUserEmail(selectedOrder)}
                    onClose={() => setSelectedOrder(null)}
                />
            )}

        </div>
    )
}

export default OrdersManage
