
import { useEffect, useState } from "react"
import { useParams, useNavigate, useLocation } from "react-router-dom"
import { shallowEqual, useDispatch, useSelector } from "react-redux"

import { getProductById } from "../services/productService"
import { toggleWishlist } from "../features/wishlistSlice"
import { addToCart, removeFromCart } from "../features/cartSlice"
import { useAuth } from "../context/AuthContext"

function BookDetails() {
  const { id } = useParams()

  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const { user } = useAuth()

  const products = useSelector((state) => state.products.items)

  const wishlist = useSelector((state) => state.wishlist.wishlist)

  const cartBookIds = useSelector(
    (state) => state.cart.cart.map((item) => item.id),
    shallowEqual
  )

  const [book, setBook] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const existingBook = products.find(
      (item) => String(item.id) === id
    )

    if (existingBook) {
      setBook(existingBook)
      setLoading(false)
      return
    }

    getProductById(id)
      .then((data) => setBook(data))
      .catch((error) => console.log(error))
      .finally(() => setLoading(false))
  }, [id, products])

  // Reset quantity when user changes
  useEffect(() => {
    setQuantity(1)
  }, [id])

  // CHECK WISHLIST
  const isWishlisted = wishlist.some(
    (item) => String(item.id) === id
  )

  // CHECK CART
  const isInCart = cartBookIds.some(
    (bookId) => String(bookId) === String(id)
  )

  // WISHLIST
  const handleWishlist = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          pendingAction: {
            type: "wishlist",
            book,
          },
        },
      })

      return
    }

    dispatch(toggleWishlist(book))
  }

  // ADD / REMOVE FROM CART
  const handleAddToCart = () => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          pendingAction: {
            type: "addToCart",
            book,
            quantity,
          },
        },
      })

      return
    }

    if (isInCart) {
      dispatch(removeFromCart(book.id))
      return
    }

    if (!book || Number(book.stock) <= 0) return

    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(book))
    }

    
  }

  if (loading) {
    return <p className="text-center py-20">Loading book...</p>
  }

  if (!book) {
    return <p className="text-center py-20">Book not found!</p>
  }

  return (
    <section className="min-h-screen bg-green-50 py-16 px-6 md:px-16">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

        <div>
          <img
            src={book.image}
            alt={book.title}
            className="w-full h-96 object-contain rounded-xl bg-gray-100 p-5"
          />
        </div>

        <div>
          <h2 className="text-3xl font-bold text-green-800">
            {book.title}
          </h2>

          <p className="text-gray-500 mt-3">
            Author: {book.author}
          </p>

          <p className="text-yellow-500 mt-3">
            ⭐ {book.rating}
          </p>

          <p className="text-green-700 text-2xl font-bold mt-5">
            ₹{book.price}
          </p>

          <p className="text-gray-600 mt-5 leading-7">
            {book.description}
          </p>

          <p className="mt-5 font-semibold">
            Stock: {book.stock}
          </p>

          {Number(book.stock) > 0 ? (
            <>
              <label className="block mt-5 mb-3 font-semibold">
                Quantity
              </label>

              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    setQuantity((prev) => Math.max(1, prev - 1))
                  }
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-lg bg-green-700 text-white text-xl disabled:bg-gray-400"
                >
                  -
                </button>

                <span className="text-xl font-bold">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity((prev) =>
                      Math.min(Number(book.stock), prev + 1)
                    )
                  }
                  disabled={quantity >= Number(book.stock)}
                  className="w-10 h-10 rounded-lg bg-green-700 text-white text-xl disabled:bg-gray-400"
                >
                  +
                </button>
              </div>
            </>
          ) : (
            <p className="text-red-600 font-bold mt-5">
              Out of Stock
            </p>
          )}

          <p className="mt-4 font-semibold">
            Total: ₹{Number(book.price) * quantity}
          </p>

          <button
            onClick={handleAddToCart}
            disabled={Number(book.stock) <= 0 && !isInCart}
            className={`w-full mt-6 text-white py-3 rounded-lg ${
              isInCart
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-700 hover:bg-green-800"
            } disabled:bg-gray-400`}
          >
            {isInCart ? "Remove from Cart" : "Add to Cart"}
          </button>

          <button
            onClick={handleWishlist}
            className="w-full mt-3 border border-red-500 text-red-600 py-3 rounded-lg hover:bg-red-50"
          >
            {isWishlisted
              ? "♥ Remove from Wishlist"
              : "♡ Add to Wishlist"}
          </button>
        </div>
      </div>
    </section>
  )
}

export default BookDetails
