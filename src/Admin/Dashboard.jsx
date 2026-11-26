
import { useEffect } from "react"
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

    const totalRevenue = orders.filter((order)=>order.status==="Delivered")
    
.reduce((total, order) => {

        return total + Number(order.total)
    }, 0)


    // Order Status Count
    const pendingOrders = orders.filter(
        (order) => order.status === "Pending").length

    const processingOrders = orders.filter(
        (order) => order.status === "Processing").length

    const shippedOrders = orders.filter(
        (order) => order.status === "Shipped").length

    const deliveredOrders = orders.filter(
        (order) => order.status === "Delivered").length

    const cancelledOrders = orders.filter(
        (order) => order.status === "Cancelled").length

    // Recent 5 Orders
    const recentOrders = [...orders].slice(-5).reverse()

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
                    <h2>₹{totalRevenue}</h2>
                </div>

            </div>

            {/* Order Status Overview */}

            <div className="dashboard-section">

                <h2>Order Status Overview</h2>

                <div className="status-cards">

                    <div className="status-card pending">
                        <h3>Pending</h3>
                        <h2>{pendingOrders}</h2>
                    </div>

                    <div className="status-card processing">
                        <h3>Processing</h3>
                        <h2>{processingOrders}</h2>
                    </div>

                    <div className="status-card shipped">
                        <h3>Shipped</h3>
                        <h2>{shippedOrders}</h2>
                    </div>

                    <div className="status-card delivered">
                        <h3>Delivered</h3>
                        <h2>{deliveredOrders}</h2>
                    </div>

                    <div className="status-card cancelled">
                        <h3>Cancelled</h3>
                        <h2>{cancelledOrders}</h2>
                    </div>

                </div>

            </div>


        </div>
    )
}

export default Dashboard
