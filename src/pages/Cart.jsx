
import { useSelector, useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../features/cartSlice"

function Cart() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const cart = useSelector((state) => state.cart.cart)

  const total = cart.reduce(
    (sum, book) => sum + Number(book.price) * book.quantity,
    0
  )

  return (
    <section className="min-h-screen bg-green-50 py-16 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
        My Cart 🛒
      </h2>
{/* IF CART EMPTY */}
      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600 mb-6">
            Your cart is empty!
          </p>

          <button
            onClick={() => navigate("/products")}
            className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
          >
            Explore Books
          </button>
        </div>
// OR NOT        
      ) : (
        <div className="max-w-5xl mx-auto">
          <div className="space-y-5">
            {cart.map((book) => (
              <div
                key={book.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col md:flex-row items-center gap-6"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-32 h-36 object-contain bg-gray-100 rounded-lg p-2"
                />

                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-xl font-bold text-gray-800">
                    {book.title}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {book.author}
                  </p>

                  <p className="text-green-700 font-bold mt-2">
                    ₹{book.price}
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    Available stock: {book.stock}
                  </p>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => dispatch(decreaseQuantity(book.id))}
                    disabled={book.quantity <= 1}
                    className="bg-gray-200 px-4 py-2 rounded-lg font-bold disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="font-bold text-lg">
                    {book.quantity}
                  </span>

                  <button
                    onClick={() => dispatch(increaseQuantity(book.id))}
                    disabled={book.quantity >= Number(book.stock)}
                    className="bg-gray-200 px-4 py-2 rounded-lg font-bold disabled:opacity-40"
                  > 
                    +
                  </button>
                </div>

                <div className="text-center">
                  <p className="font-bold text-lg">
                    ₹{Number(book.price) * book.quantity}
                  </p>

                  <button
                    onClick={() => dispatch(removeFromCart(book.id))}
                    className="text-red-600 mt-3 hover:text-red-800"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white shadow-md rounded-xl p-6 mt-8 text-right">
            <h3 className="text-2xl font-bold text-green-800">
              Total: ₹{total}
            </h3>

            <button
              onClick={() => navigate("/checkout")}
              className="mt-5 bg-green-700 text-white px-8 py-3 rounded-lg hover:bg-green-800"
            >
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default Cart
