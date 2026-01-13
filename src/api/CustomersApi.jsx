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

// Fetch approved customers
export const fetchApprovedCustomers = async (params = {}) => {
  const response = await axiosInstance.get("/admin/customers/approved/", {
    params,
  });
  return response.data; // { count, next, previous, results }
};




// 🔹 GET pending customers
export const getPendingCustomers = async (params) => {
  const res = await axiosInstance.get("/admin/customers/pending/", {
    params,
  });
  return res.data;
};



//Approve customer request
export const approveCustomer = async (customer_id) => {
  const response = await axiosInstance.put(
    `/admin/customers/${customer_id}/approve/`,
    {
      is_approved: true,
    }
  );
  return response.data;
};




