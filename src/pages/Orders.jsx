
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useAuth } from "../context/AuthContext"
import { fetchOrders} from "../features/orderSlice"

function Orders() {
  const dispatch = useDispatch()

  const { user } = useAuth()

  const orders = useSelector((state) => state.orders.items)

  const loading = useSelector((state) => state.orders.loading)

  useEffect(() => {
    if (user) {
      dispatch(fetchOrders(user.id))
    }
  }, [dispatch, user])





  return (
    <section className="min-h-screen bg-green-50 py-16 px-6 md:px-12">

      <h2 className="text-3xl font-bold text-green-800 text-center mb-10">
        My Orders
      </h2>

      {loading ? (
        <p className="text-center py-10">
          Loading orders...
        </p>
      ) : orders.length === 0 ? (
        <p className="text-center text-xl text-gray-600 py-10">
          You have no orders yet!
        </p>
      ) : (
        <div className="max-w-5xl mx-auto space-y-6">

          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-xl shadow-md p-6"
            >

              <div className="flex flex-col md:flex-row justify-between gap-3 mb-5">

                <div>
                  <h3 className="text-xl font-bold text-green-800">
                    Order #{order.id}
                  </h3>

                  <p className="text-sm text-gray-500 mt-2">
                    Date: {new Date(order.date).toLocaleDateString()}
                  </p>
                </div>

                <span className="text-green-700 font-semibold">
                  {order.status}
                </span>

              </div>

              <div className="space-y-3">

                {order.items.map((book, index) => (
                  <div
                    key={`${book.id}-${index}`}
                    className="flex justify-between border-b pb-3"
                  >
                    <span>
                      {book.title} × {book.quantity}
                    </span>

                    <span>
                      ₹{Number(book.price) * book.quantity}
                    </span>
                  </div>
                ))}

              </div>

              <div className="mt-5">

                <p className="text-gray-600">
                  Delivery Address: {order.address}
                </p>

                {order.phone && (
                  <p className="text-gray-600 mt-1">
                    Phone: {order.phone}
                  </p>
                )}

                <h3 className="text-xl font-bold text-green-800 text-right mt-4">
                  Total: ₹{order.total}
                </h3>

              </div>

            </div>
           
          ))}

        </div>
      )}

    </section>
  )
}

export default Orders
