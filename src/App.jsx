
import { lazy, Suspense } from "react"
import { Routes, Route, Outlet, Navigate } from "react-router-dom"

// REUSABLE COMPONENTS
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"
import UserDataSync from "./components/UserDataSync"
import Layout from "./Admin/Layout"
import AdminProtectedRoute from "./Admin/AdminProtectedRoute"

// USER PAGES
const Home = lazy(() => import("./pages/Home"))
const Products = lazy(() => import("./pages/Products"))
const About = lazy(() => import("./pages/About"))
const BookDetails = lazy(() => import("./pages/BookDetails"))
const Wishlist = lazy(() => import("./pages/Wishlist"))
const Cart = lazy(() => import("./pages/Cart"))
const Login = lazy(() => import("./pages/Login"))
const Register = lazy(() => import("./pages/Register"))
const Checkout = lazy(() => import("./pages/Checkout"))
const Orders = lazy(() => import("./pages/Orders"))

// ADMIN PAGES
const ProductsManage = lazy(() => import("./Admin/ProductsManage"))
const OrdersManage = lazy(() => import("./Admin/OrdersManage"))
const UserManage = lazy(() => import("./Admin/usersManage"))
const Dashboard = lazy(() => import("./Admin/Dashboard"))
const AdminLogin = lazy(() => import("./Admin/AdminLogin"))
const ArchiveProducts = lazy(() => import("./Admin/ArchiveProducts"))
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

            <Suspense fallback={<p className="text-center py-20">Loading page...</p>}>
                <Outlet />
            </Suspense>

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
                <Route
                    index
                    element={
                        <Suspense fallback={<p className="text-center py-20">Loading page...</p>}>
                            <AdminLogin />
                        </Suspense>
                    }
                />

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
