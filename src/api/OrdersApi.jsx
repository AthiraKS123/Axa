// import axios from "axios";

// const BASE_URL = "/api"; // 👈 proxy will handle IP

// export const fetchUpcomingOrders = async () => {
//   const response = await axios.get(
//     `${BASE_URL}/admin/orders/upcoming/`
//   );
//   return response.data;
// };


import axiosInstance from "./axiosInstance";

//fetch all orders
export const fetchUpcomingOrders = async () => {
  const response = await axiosInstance.get("/admin/orders/upcoming/");
  console.log(response,"ressssssss");
  return response.data;
};

//view by id
export const fetchOrderDetails = async (orderId) => {
  const response = await axiosInstance.get(`/admin/orders/${orderId}/`);
  return response.data;
};