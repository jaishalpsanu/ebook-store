
import { useEffect, useMemo, useState } from "react"
import { shallowEqual, useDispatch, useSelector } from "react-redux"
import { useNavigate, useLocation } from "react-router-dom"

import { fetchProducts } from "../features/productSlice"
import { toggleWishlist } from "../features/wishlistSlice"
import { addToCart } from "../features/cartSlice"
import { useAuth } from "../context/AuthContext"

function Products() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()

  const { user } = useAuth()

  const products = useSelector((state) => state.products.items)
  const loading = useSelector((state) => state.products.loading)
  const wishlist = useSelector((state) => state.wishlist.wishlist)
  const cartBookIds = useSelector(
    (state) => state.cart.cart.map((book) => book.id),
    shallowEqual
  )

  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("All")
  const [sort, setSort] = useState("default")
  const [page, setPage] = useState(1)

  const perPage = 8

  useEffect(() => {
    if (products.length === 0) {
      dispatch(fetchProducts())
    }
  }, [dispatch, products.length])

  const categories = useMemo(
    () => ["All", ...new Set(products.map((book) => book.category))],
    [products]
  )


  //SEARCH AND CATEGORY FILTER
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((book) => {
      const matchSearch = book.title
        .toLowerCase()
        .includes(search.toLowerCase())

      const matchCategory =
        category === "All" || book.category === category

      return matchSearch && matchCategory
    })

    //FILTERING LOW,HIGH
    if (sort === "low") {
      filtered = [...filtered].sort(
        (a, b) => Number(a.price) - Number(b.price)
      )
    }

    if (sort === "high") {
      filtered = [...filtered].sort(
        (a, b) => Number(b.price) - Number(a.price)
      )
    }

    return filtered
  }, [products, search, category, sort])

  //PAGINATION
  const totalPages = Math.ceil(
    filteredProducts.length / perPage
  )

  const startIndex = (page - 1) * perPage

  const displayedProducts = useMemo(
    () => filteredProducts.slice(startIndex, startIndex + perPage),
    [filteredProducts, startIndex]
  )


  //ADD WISHLIST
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
      })
      return
    }

    dispatch(toggleWishlist(book))
  }

  //ADD TO CART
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
      })

      return
    }

    if (Number(book.stock) <= 0) return

    dispatch(addToCart(book))
  }

  return (
    <section className="min-h-screen bg-green-50 py-12 px-6 md:px-12">
      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
        Our Books
      </h2>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <input
          type="text"
          placeholder="Search books..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value)
            setPage(1)
          }}
          className="border border-gray-300 rounded-lg p-3 flex-1"
        />

        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1)
          }}
          className="border border-gray-300 rounded-lg p-3"
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value)
            setPage(1);
          }}
          className="border border-gray-300 rounded-lg p-3"
        >
          <option value="default">Default</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      {loading ? (
        <p className="text-center text-lg py-10">
          Loading books...
        </p>
      ) : displayedProducts.length === 0 ? (
        <p className="text-center text-lg py-10 text-gray-600">
          No books found!
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {displayedProducts.map((book) => {
            const isWishlisted = wishlist.some(
              (item) => item.id === book.id)

            const isInCart = cartBookIds.some(
              (id) => id === book.id)

            return (
              <div
                key={book.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={book.image}
                  alt={book.title}
                  onClick={() => navigate(`/products/${book.id}`)}
                  className="w-full h-64 object-contain p-4 bg-gray-100 cursor-pointer"
                />

                <div className="p-5">
                  <h3
                    onClick={() => navigate(`/products/${book.id}`)}
                    className="text-lg font-bold text-gray-800 cursor-pointer"
                  >
                    {book.title}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {book.author}
                  </p>

                  <p className="text-yellow-500 mt-2">
                    ⭐ {book.rating}
                  </p>

                  <p className="text-green-700 font-bold text-xl mt-2">
                    ₹{book.price}
                  </p>
                  {Number(book.stock) <= 0 ? (
                    <p className="text-red-600 font-semibold mt-2">
                      Out of stock
                    </p>
                  ) : Number(book.stock) <= 5 ? (
                    <p className="text-red-600 font-semibold mt-2">
                      Only {book.stock} left
                    </p>
                  ) : null}

                  <button
                    onClick={() => handleWishlist(book)}
                    className="w-full mt-3 border border-red-500 text-red-600 py-2 rounded-lg hover:bg-red-50"
                  >
                    {isWishlisted
                      ? "♥ Remove Wishlist"
                      : "♡ Add Wishlist"}
                  </button>

                  <button
                    onClick={() => handleAddToCart(book)}
                    disabled={isInCart || Number(book.stock) <= 0}
                    className={`w-full mt-3 py-2 rounded-lg text-white ${isInCart || Number(book.stock) <= 0
                        ? "bg-gray-400"
                        : "bg-green-700 hover:bg-green-800"
                      }`}
                  >
                    {Number(book.stock) <= 0
                      ? "out of stock"
                      : isInCart
                        ? "Added to Cart"
                        : "Add to Cart"}
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-10">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="bg-green-700 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            Previous
          </button>

          <span className="font-semibold">
            Page {page} of {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="bg-green-700 text-white px-4 py-2 rounded disabled:bg-gray-400"
          >
            Next
          </button>
        </div>
      )}
    </section>
  )
}

export default Products;
