
import { useState } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { useDispatch } from "react-redux"

import { useAuth } from "../context/AuthContext"
import { addToCart } from "../features/cartSlice"
import { toggleWishlist } from "../features/wishlistSlice"

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const { login } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    setLoading(true)
    setError("")

    try {
      await login(email, password)

      const pendingAction = location.state?.pendingAction

      if (pendingAction) {
        if (pendingAction.type === "addToCart") {
          dispatch(addToCart(pendingAction.book))
        }

        if (pendingAction.type === "wishlist") {
          dispatch(toggleWishlist(pendingAction.book))
        }
      }

      const destination = location.state?.from || "/";

      navigate(destination, { replace: true })
    } catch (error) {
      setError(error.message || "Login failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="min-h-screen bg-green-50 flex items-center justify-center px-6 py-12">

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
          Login
        </h2>

        <form onSubmit={handleLogin}>

          <label className="block font-semibold mb-2">
            Email
          </label>

          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="Enter your email"
            className="w-full border rounded-lg p-3 mb-5"
          />

          <label className="block font-semibold mb-2">
            Password
          </label>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="Enter your password"
            className="w-full border rounded-lg p-3 mb-5"
          />

          {error && (
            <p className="text-red-600 mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 disabled:bg-gray-400"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-green-700 font-semibold"
          >
            Register
          </Link>
        </p>

      </div>

    </section>
  );
}

export default Login
