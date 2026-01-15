// import axios from "axios";

// const BASE_URL = "/api"; // 👈 proxy will handle IP

// export const fetchUpcomingOrders = async () => {
//   const response = await axios.get(
//     `${BASE_URL}/admin/orders/upcoming/`
//   );
//   return response.data;
// };


import axiosInstance from "./axiosInstance";

export const fetchUpcomingOrders = async () => {
  const response = await axiosInstance.get("/admin/orders/upcoming/");
  console.log(response,"ressssssss");
  return response.data;
};