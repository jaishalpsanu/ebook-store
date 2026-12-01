
import { useEffect, useMemo } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { shallowEqual, useDispatch, useSelector } from "react-redux"

import { fetchProducts } from "../features/productSlice"
import { toggleWishlist } from "../features/wishlistSlice"
import { addToCart } from "../features/cartSlice"

import { useAuth } from "../context/AuthContext"

function TopRatedBooks() {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useDispatch()

  const { user } = useAuth()

  const books = useSelector((state) => state.products.items)

  const loading = useSelector((state) => state.products.loading)

  const wishlist = useSelector((state) => state.wishlist.wishlist)

  const cartBookIds = useSelector(
    (state) => state.cart.cart.map((book) => book.id),
    shallowEqual
  )

  useEffect(() => {
    if (books.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, books.length])

  const topBooks = useMemo(
    () => [...books]
      .sort((a, b) => Number(b.rating) - Number(a.rating))
      .slice(0, 5),
    [books]
  )

  const handleAddToCart = (book) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          pendingAction: {
            type: "addToCart",
            book,
          },
        },
      });
      return;
    }

    dispatch(addToCart(book));
  };

  const handleWishlist = (book) => {
    if (!user) {
      navigate("/login", {
        state: {
          from: location.pathname,
          pendingAction: {
            type: "wishlist",
            book,
          },
        },
      });
      return;
    }

    dispatch(toggleWishlist(book));
  };

  return (
    <section className="py-16 px-6 md:px-16 bg-gray-50">

      <h2 className="text-3xl font-bold text-center mb-3">
        Top Rated Books
      </h2>

      <p className="text-center text-gray-500 mb-10">
        Discover our most people loved books
      </p>

      {loading ? (
        <p className="text-center py-10">
          Loading books...
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">

          {topBooks.map((book) => {
            const isWishlisted = wishlist.some(
              (item) => item.id === book.id
            );

            const isInCart = cartBookIds.some(
              (id) => id === book.id
            );

            return (
              <div
                key={book.id}
                className="relative bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition cursor-pointer"
                onClick={() => navigate(`/products/${book.id}`)}
              >

                <button
                  onClick={(e) => {
                    // PREVENT PARENT PROPAGATE 
                    e.stopPropagation();
                    handleWishlist(book);
                  }}
                  className={`absolute top-3 right-3 z-10 text-3xl bg-white rounded-full w-10 h-10 shadow ${
                    isWishlisted
                      ? "text-red-600"
                      : "text-gray-500 hover:text-red-600"
                  }`}
                >
                  {isWishlisted ? "♥" : "♡"}
                </button>

                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-64 object-cover"
                />

                <div className="p-5">

                  <h3 className="font-bold text-lg mb-2">
                    {book.title}
                  </h3>

                  <p className="text-gray-500 text-sm mb-3">
                    {book.author}
                  </p>

                  <div className="flex justify-between items-center">

                    <span className="text-yellow-500 font-semibold">
                      ⭐ {book.rating}
                    </span>

                    <span className="text-green-600 font-bold">
                      ₹{book.price}
                    </span>

                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(book);
                    }}
                    disabled={isInCart || Number(book.stock) <= 0}
                    className={`w-full mt-4 py-2 rounded-lg text-white ${
                      isInCart || Number(book.stock) <= 0
                        ? "bg-gray-500"
                        : "bg-green-700 hover:bg-green-800"
                    }`}
                  >
                    {Number(book.stock) <= 0
                      ? "Out of Stock"
                      : isInCart
                      ? "Added to Cart"
                      : "Add to Cart"}
                  </button>

                </div>
              </div>
            );
          })}

          {!loading && topBooks.length === 0 && (
            <p className="text-center col-span-full">
              No books available.
            </p>
          )}

        </div>
      )}

    </section>
  );
}

export default TopRatedBooks;
