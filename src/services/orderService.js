import axios from "axios"
import api from "./api"

export const getOrders = async (userId) => {
  const response = await api.get(`/orders?userId=${userId}`);
  return response.data
}

export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData)
  return response.data
}
export const changeOrderStatus = async (id, status) => {
    const res = await axios.patch(
        `http://localhost:3000/orders/${id}`,
        { status },

    )
    return res.data
}
