

import axiosInstance from "./axiosInstance";

//fetch all orders
export const fetchUpcomingOrders = async (page = 1) => {
  const response = await axiosInstance.get(`/admin/orders/?page=${page}`);
  return response.data;
};

//view by id
export const fetchOrderDetails = async (orderId) => {
  const response = await axiosInstance.get(`/admin/orders/${orderId}/`);
  return response.data;
};