
import { Routes, Route, Outlet,Navigate } from "react-router-dom"

// REUSABLE COMPONENTS
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"
import UserDataSync from "./components/UserDataSync"

// USER PAGES
import Home from "./pages/Home"
import Products from "./pages/Products"
import About from "./pages/About"
import BookDetails from "./pages/BookDetails"
import Wishlist from "./pages/Wishlist"
import Cart from "./pages/Cart"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Checkout from "./pages/Checkout"
import Orders from "./pages/Orders"

// ADMIN LAYOUT
import Layout from "./Admin/Layout"
import ProductsManage from "./Admin/ProductsManage"
import OrdersManage from "./Admin/OrdersManage"
import UserManage from "./Admin/usersManage"
import Dashboard from "./Admin/Dashboard"
import AdminLogin from "./Admin/AdminLogin"
import AdminProtectedRoute from "./Admin/AdminProtectedRoute"
import ArchiveProducts from "./Admin/ArchiveProducts"
// USER LAYOUT
function Redirectlogin(){
    const user = localStorage.getItem("user")

    return user ? <Navigate to="/" replace/> : <Login/>
}
function UserLayout() {
    return (
        <>
            <UserDataSync />

            <Navbar />

            <Outlet />

            <Footer />
        </>
    )
}


function App() {
    return (
        <Routes>

            {/* USER ROUTES */}
            <Route element={<UserLayout />}>

                <Route path="/" element={<Home />} />

                <Route path="/products" element={<Products />} />

                <Route
                    path="/products/:id"
                    element={<BookDetails />}
                />

                <Route path="/about" element={<About />} />

                <Route path="/login" element={<Redirectlogin/>} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/wishlist"
                    element={
                        <ProtectedRoute>
                            <Wishlist />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <ProtectedRoute>
                            <Cart />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/checkout"
                    element={
                        <ProtectedRoute>
                            <Checkout />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/orders"
                    element={
                        <ProtectedRoute>
                            <Orders />
                        </ProtectedRoute>
                    }
                />

            </Route>


            <Route path="/admin">

                {/* Admin Login */}
                <Route index element={<AdminLogin />} />

                {/* Protected Admin Pages */}
                <Route element={<AdminProtectedRoute />}>
                    <Route element={<Layout />}>
                        <Route path="dashboard" element={<Dashboard />} />
                        <Route path="productsmanage" element={<ProductsManage />} />
                        <Route path="ordersmanage" element={<OrdersManage />} />
                        <Route path="usersmanage" element={<UserManage />} />
                        <Route path="archive" element={<ArchiveProducts />} />
                    </Route>
                </Route>

            </Route>


            {/* PAGE NOT FOUND */}
            <Route
                path="*"
                element={
                    <div className="text-center py-20 text-2xl">
                        Page Not Found
                    </div>
                }
            />  

        </Routes>
    )
}

export default App
