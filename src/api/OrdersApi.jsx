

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

// fetch all zones
export const fetchZones = async () => {
  const response = await axiosInstance.get(`/admin/zone/`);
  return response.data;
};

// fetch zone orders by zoneId
export const fetchZoneOrders = async (zoneId) => {
  const response = await axiosInstance.get(
    `/zones/${zoneId}/orders/locations/`
  );
  return response.data;
};

export const updateOrderStatus = async (id, payload) => {
  const response = await axiosInstance.patch(
    `/admin/orders/${id}/status/`,
    payload
  );
  return response.data;
};

export const fetchScheduledOrders = async (page = 1) => {
  const response = await axiosInstance.get(
    `/admin/orders/scheduled/?page=${page}`
  );
  return response.data;
};


export const fetchInstantOrders = async (page = 1) => {
  const response = await axiosInstance.get(
    `/admin/orders/instant/?page=${page}`
  );
  return response.data;
};

export const fetchCompletedOrders = async (page = 1) => {
  const response = await axiosInstance.get(
    `/admin/orders/completed/?page=${page}`
  );
  return response.data;
};
// view completed order by id ✅
export const fetchCompletedOrderDetails = async (orderId) => {
  const response = await axiosInstance.get(
    `/admin/orders/completed/${orderId}/`
  );
  return response.data;
};