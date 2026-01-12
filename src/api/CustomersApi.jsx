// import axiosInstance from "./axiosInstance";

import axiosInstance from "./axiosInstance";

// Fetch pending customers
export const fetchPendingCustomers = async (params = {}) => {
  const response = await axiosInstance.get(
    "/admin/customers/pending/",
    { params } // page, limit, search, area
  );
  return response.data;
};


export const fetchCustomerDetails = async (customer_id) => {
  const response = await axiosInstance.get(`/admin/customers/${customer_id}/`);
  return response.data;
};
};