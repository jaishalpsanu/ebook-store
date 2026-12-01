
import { useEffect, useMemo } from "react"
import { useDispatch, useSelector } from "react-redux"

import { fetchProducts } from "../features/productSlice"
import { AllOrders } from "../features/orderSlice"
import { fetchUsers } from "../features/userSlice"

import "./css/Dashboard.css"

function Dashboard() {  

    const dispatch = useDispatch()

    const products = useSelector((state) => state.products.items || [])

    const orders = useSelector((state) => state.orders.items || [])

    const users = useSelector((state) => state.users.items || [])

    useEffect(() => {
        dispatch(fetchProducts())
        dispatch(AllOrders())
        dispatch(fetchUsers())
    }, [dispatch])

    // Total Revenue

    const orderSummary = useMemo(
        () =>
            orders.reduce(
                (summary, order) => {
                    if (order.status === "Delivered") {
                        summary.totalRevenue += Number(order.total)
                    }

                    if (order.status === "Pending") summary.pendingOrders += 1
                    if (order.status === "Processing") summary.processingOrders += 1
                    if (order.status === "Shipped") summary.shippedOrders += 1
                    if (order.status === "Delivered") summary.deliveredOrders += 1
                    if (order.status === "Cancelled") summary.cancelledOrders += 1

                    return summary
                },
                {
                    totalRevenue: 0,
                    pendingOrders: 0,
                    processingOrders: 0,
                    shippedOrders: 0,
                    deliveredOrders: 0,
                    cancelledOrders: 0,
                }
            ),
        [orders]
    )



    return (
        <div className="dashboard">

            <h1>Dashboard</h1>
            <p className="dashboard-subtitle">
                Welcome to Admin Panel
            </p>

            {/* Summary Cards */}

            <div className="dashboard-cards">

                <div className="dashboard-card">
                    <div className="card-icon">📦</div>
                    <h3>Total Products</h3>
                    <h2>{products.length}</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">🛒</div>
                    <h3>Total Orders</h3>
                    <h2>{orders.length}</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">👥</div>
                    <h3>Total Users</h3>
                    <h2>{users.length}</h2>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon">💰</div>
                    <h3>Total Revenue</h3>
                    <h2>₹{orderSummary.totalRevenue}</h2>
                </div>

            </div>

            {/* Order Status Overview */}

            <div className="dashboard-section">

                <h2>Order Status Overview</h2>

                <div className="status-cards">

                    <div className="status-card pending">
                        <h3>Pending</h3>
                        <h2>{orderSummary.pendingOrders}</h2>
                    </div>

                    <div className="status-card processing">
                        <h3>Processing</h3>
                        <h2>{orderSummary.processingOrders}</h2>
                    </div>

                    <div className="status-card shipped">
                        <h3>Shipped</h3>
                        <h2>{orderSummary.shippedOrders}</h2>
                    </div>

                    <div className="status-card delivered">
                        <h3>Delivered</h3>
                        <h2>{orderSummary.deliveredOrders}</h2>
                    </div>

                    <div className="status-card cancelled">
                        <h3>Cancelled</h3>
                        <h2>{orderSummary.cancelledOrders}</h2>
                    </div>

                </div>

            </div>


        </div>
    )
}

export default Dashboard
