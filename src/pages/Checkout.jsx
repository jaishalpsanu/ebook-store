
import { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

import { placeOrder } from "../features/orderSlice"
import { clearCart } from "../features/cartSlice"
import { useAuth } from "../context/AuthContext"
import axios from "axios"

function Checkout() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user } = useAuth()

  const cart = useSelector((state) => state.cart.cart)

  const [address, setAddress] = useState("")
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const total = cart.reduce(
    (sum, book) => sum + Number(book.price) * book.quantity,
    0
  )

  const handleOrder = async (e) => {
    e.preventDefault()

    if (cart.length === 0) {
      setError("Your cart is empty")
      return
    }

    setLoading(true)
    setError("")


    const orderData = {

      userId: user.id,
      items: cart,
      address,
      phone,
      total,
      date: new Date().toISOString(),
      status: "Placed",
    }

    try {
      await dispatch(placeOrder(orderData)).unwrap()


   await Promise.all(
  cart.map((book) =>
    axios.patch(`http://localhost:3000/products/${book.id}`, {
      stock: book.stock - book.quantity,
    })
  )
)

      dispatch(clearCart())

      navigate("/orders")
    } catch (error) {
      setError("Unable to place order. Please try again.")
      console.log(error)
    } finally {
      setLoading(false)
    }
  }
  // IF CART EMPTY
  if (cart.length === 0) {
    return (
      <section className="min-h-screen bg-green-50 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-green-800">
          Your cart is empty
        </h2>

        <button
          onClick={() => navigate("/products")}
          className="mt-5 bg-green-700 text-white px-6 py-3 rounded-lg"
        >
          Explore Books
        </button>
      </section>
    )
  }

  return (
    <section className="min-h-screen bg-green-50 py-16 px-6">

      <div className="max-w-xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
          Checkout
        </h2>

        <div className="mb-6">

          <h3 className="font-bold text-lg mb-3">
            Order Summary
          </h3>

          {cart.map((book) => (
            <div
              key={book.id}
              className="flex justify-between py-2 border-b"
            >
              <span>
                {book.title} × {book.quantity}
              </span>

              <span>
                ₹{Number(book.price) * book.quantity}
              </span>
            </div>
          ))}

          <h3 className="text-xl font-bold text-green-800 text-right mt-4">
            Total: ₹{total}
          </h3>

        </div>

        <form onSubmit={handleOrder}>

          <label className="block font-semibold mb-2">
            Delivery Address
          </label>

          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
            rows="2"
            placeholder="Enter your full address"
            className="w-full border rounded-lg p-3 mb-5"
          />

          <label className="block font-semibold mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            pattern="[0-9]{10}"
            maxLength="10"
            placeholder="Enter 10 digit phone number"
            className="w-full border rounded-lg p-3 mb-5"
          />

          {error && (
            <p className="text-red-600 mb-4">
              {error}
            </p>
          )}

          <button
            type="submit"

            className="w-full bg-green-700 text-white py-3 rounded-lg hover:bg-green-800 disabled:bg-gray-400"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </form>

      </div>

    </section>
  )
}

export default Checkout
