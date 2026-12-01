
import logo from "../assets/ebook-logo.png"
import { memo, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { useAuth } from "../context/AuthContext"

const CartCount = memo(function CartCount() {
  const cartCount = useSelector((state) =>
    state.cart.cart.reduce((total, book) => total + book.quantity, 0)
  )

  return cartCount > 0 ? (
    <span className="absolute -top-2 -right-3 bg-green-700 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
      {cartCount}
    </span>
  ) : null
})

function NavbarComponent() {
  const navigate = useNavigate()

  const { user, logout } = useAuth()

  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  )

  const wishlist = useSelector((state) => state.wishlist.wishlist
  )

  const handleThemeToggle = () => {
    const nextIsDarkMode = !isDarkMode
    localStorage.setItem("theme", nextIsDarkMode ? "dark" : "light")
    document.documentElement.classList.toggle("dark-theme", nextIsDarkMode)
    setIsDarkMode(nextIsDarkMode)
  }

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div className="w-full bg-white shadow-md px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50">

      <div className="flex items-center gap-2">
        <img
          src={logo}
          alt="Logo"
          className="w-12 h-12 object-contain"
        />

        <h2 className="text-2xl font-bold text-green-700">
          <Link to="/">EBook-Store</Link>
        </h2>
      </div>

      <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>
        <li><Link to="/about">About</Link></li>

        {user && (
          <li>
            <Link to="/orders">Orders</Link>
          </li>
        )}
      </ul>

      <div className="flex items-center gap-5">

        {user && (
          <>
            <Link
              to="/wishlist"
              className="relative text-3xl text-red-600"
            >
        ♥

              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              className="relative text-3xl text-green-700"
            >
              🛒
              <CartCount />
            </Link>
          </>
        )}

      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={handleThemeToggle}
          aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="theme-toggle border border-green-600 text-green-700 px-3 py-2 rounded-lg"
        >
          {isDarkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

        {user ? (
          <>
            <span className="font-semibold text-green-800">
              Hi, {user.name}
            </span>

            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/register"
              className="border border-green-600 text-green-700 px-4 py-2 rounded-lg"
            >
              Register
            </Link>

            <Link
              to="/login"
              className="bg-green-700 text-white px-5 py-2 rounded-lg"
            >
              Login
            </Link>
          </>
        )}

      </div>

    </div>
  );
}

export default memo(NavbarComponent)
