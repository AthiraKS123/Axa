

// CustomersApi.jsx
import axiosInstance from "./axiosInstance";

// ----------------------
// Fetch pending customers
// ----------------------
export const fetchPendingCustomers = async (params = {}) => {
  try {
    const response = await axiosInstance.get("/admin/customers/pending/", {
      params, // page, limit, search, area
    });

    // Normalize each customer to always have customer_id
    const normalized = response.data.results.map((c) => ({
      ...c,
      customer_id: c.customer_id || c.id,
    }));

    return { ...response.data, results: normalized };
  } catch (error) {
    console.error("Error fetching pending customers:", error.response || error);
    throw error;
  }
};

// ----------------------
// Fetch approved customers
// ----------------------
export const fetchApprovedCustomers = async (params = {}) => {
  try {
    const response = await axiosInstance.get("/admin/customers/approved/", {
      params,
    });
    return response.data; // { count, next, previous, results }
  } catch (error) {
    console.error("Error fetching approved customers:", error.response || error);
    throw error;
  }
};

// ----------------------
// Fetch single customer details
// ----------------------
export const fetchCustomerDetails = async (customer_id) => {
  try {
    const response = await axiosInstance.get(`/admin/customers/${customer_id}/`);
    return {
      ...response.data,
      customer_id: response.data.customer_id || response.data.id,
    };
  } catch (error) {
    console.error("Error fetching customer details:", error.response || error);
    throw error;
  }
};

// ----------------------
// Approve or reject customer
// ----------------------
export const approveCustomer = async (
  customer_id,
  isApproved = true,
  assigned_zone
) => {
  try {
    const url = `/admin/customers/${customer_id}/approve/`;

    const payload = {
      is_approved: isApproved,
      assigned_zone: assigned_zone, // ✅ NEW
    };

    const response = await axiosInstance.patch(url, payload, {
      headers: { "Content-Type": "application/json" },
    });

    return response.data;
  } catch (error) {
    console.error("Approve Customer Error:", error);
    throw error;
  }
};

// ----------------------
// Reject customer
// ----------------------
export const rejectCustomer = async (customer_id, reason) => {
  const response = await axiosInstance.patch(
    `/admin/customers/${customer_id}/approve/`,
    {
      is_approved: false,
      rejection_reason: reason,
    },
    {
      headers: { "Content-Type": "application/json" },
    }
  );
  return response.data;
};


export const fetchRejectedCustomers = async (params = {}) => {
  try {
    const response = await axiosInstance.get(
      "/admin/customers/rejected/",
      { params }
    );

    // ✅ handle both array + paginated response
    const rawData = Array.isArray(response.data)
      ? response.data
      : response.data.results || [];

    const normalized = rawData.map((c) => ({
      ...c,
      customer_id: c.customer_id || c.id,
    }));

    return { results: normalized };
  } catch (error) {
    console.error(
      "Error fetching rejected customers:",
      error.response || error
    );
    throw error;
  }
};