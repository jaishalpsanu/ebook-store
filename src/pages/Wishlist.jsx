
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { toggleWishlist } from "../features/wishlistSlice"
import { addToCart } from "../features/cartSlice"

function Wishlist() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const wishlist = useSelector((state) => state.wishlist.wishlist)

  const handleMoveToCart = (book) => {
  
    dispatch(addToCart(book))
    dispatch(toggleWishlist(book))
  }

  return (
    <section className="min-h-screen bg-green-50 py-16 px-6 md:px-12">

      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
        My Wishlist <span className="text-red-600">♥</span>
      </h2>

      {wishlist.length === 0 ? (
        <div className="text-center py-16">

          <p className="text-xl text-gray-600 mb-6">
            Your wishlist is empty!
          </p>

          <button
            onClick={() => navigate("/products")}
            className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800"
          >
            Explore Books
          </button>

        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {wishlist.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
            >

              <img
                src={book.image}
                alt={book.title}
                className="w-full h-64 object-contain p-4 bg-gray-100 cursor-pointer"
                onClick={() => navigate(`/products/${book.id}`)}
              />

              <div className="p-5">

                <h3 className="text-lg font-bold text-gray-800">
                  {book.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  {book.author}
                </p>

                <p className="text-green-700 font-bold text-xl mt-3">
                  ₹{book.price}
                </p>

                <button
                  onClick={() => handleMoveToCart(book)}
                  disabled={Number(book.stock) <= 0}
                  className="w-full mt-4 bg-green-700 text-white py-2 rounded-lg hover:bg-green-800 disabled:bg-gray-400"
                >
                  {Number(book.stock) <= 0 ? "Out of Stock" : "Move to Cart"}
                </button>

                <button
                  onClick={() => dispatch(toggleWishlist(book))}
                  className="w-full mt-3 border border-red-500 text-red-600 py-2 rounded-lg hover:bg-red-50"
                >
                  ♥ Remove from Wishlist
                </button>

              </div>
            </div>
          ))}

        </div>
      )}

    </section>
  );
}

export default Wishlist;
