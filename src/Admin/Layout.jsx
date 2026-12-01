
import { Link, Outlet, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { Suspense } from "react"
import { adminLogout } from "../features/adminAuthSlice"
import "./css/Layout.css"

function Layout() {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(adminLogout())
        navigate("/admin", { replace: true })
    }

    return (
        <div className="admin-layout">

            <aside className="sidebar">

                <h2>
                    <Link to="/admin/dashboard">Side bar</Link>
                </h2>

                <div className="sidebar-links">
                    <Link to="/admin/dashboard">Dashboard</Link>
                    <Link to="/admin/productsmanage">Products</Link>
                    <Link to="/admin/ordersmanage">Orders</Link>
                    <Link to="/admin/usersmanage">Users</Link>
                      <Link to="/admin/archive">Archives</Link>
                </div>

                <button onClick={handleLogout}>
                    Logout
                </button>

            </aside>

            <Suspense fallback={<p className="text-center py-20">Loading page...</p>}>
                <Outlet />
            </Suspense>

        </div>
    )
}

export default Layout
