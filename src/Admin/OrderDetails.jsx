
import "./css/OrderDetails.css"

function OrderDetails({ order, email, onClose }) {

    return (
        <div className="order-modal-overlay">

            <div className="order-modal">

                {/* HEADER */}

                <div className="order-modal-header">
                    <div>
                        <h2>Order Details</h2>
                        <p>Order #{order.id}</p>
                    </div>

                    <button
                        className="close-modal"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                {/* SUCCESS MESSAGE */}

                <div className="success-heading">
                    <div className="success-icon">✓</div>
                    <h3>Order Information</h3>
                    <p>Thank you! Your order has been placed.</p>
                </div>

                {/* CUSTOMER DETAILS */}

                <div className="order-info-grid">

                    <div className="order-info-card">
                        <span>Customer Email</span>
                        <strong>{email}</strong>
                    </div>

                    <div className="order-info-card">
                        <span>Order Date</span>
                        <strong>
                            {order.date
                                ? new Date(order.date).toLocaleDateString()
                                : "Not available"}
                        </strong>
                    </div>

                    <div className="order-info-card">
                        <span>Phone Number</span>
                        <strong>{order.phone || "Not available"}</strong>
                    </div>

                    <div className="order-info-card">
                        <span>Order Status</span>
                        <strong className={`modal-status ${order.status}`}>
                            {order.status}
                        </strong>
                    </div>

                </div>

                {/* ADDRESS */}

                <div className="order-address">
                    <h3>Delivery Address</h3>
                    <p>{order.address || "Address not available"}</p>
                </div>

                {/* PRODUCTS */}

                <div className="modal-products">

                    <h3>Ordered Products</h3>

                    {(order.items).map((item, index) => (

                        <div className="modal-product" key={index}>

                            <div className="modal-product-details">
                                <strong>{item.title}</strong>

                                <span>
                                    Quantity: {item.quantity}
                                </span>

                                <span>
                                    Price: ₹{item.price}
                                </span>
                            </div>

                            <strong>
                                ₹{Number(item.price) * Number(item.quantity)}
                            </strong>

                        </div>

                    ))}

                </div>

                {/* TOTAL */}

                <div className="modal-total">
                    <span>Total Amount</span>
                    <h2>₹{order.total}</h2>
                </div>

                <button
                    className="close-order-btn"
                    onClick={onClose}
                >
                    Close
                </button>

            </div>

        </div>
    )
}

export default OrderDetails
