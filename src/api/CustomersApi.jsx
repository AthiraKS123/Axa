// // import axiosInstance from "./axiosInstance";

// import axiosInstance from "./axiosInstance";

// // Fetch pending customers
// export const fetchPendingCustomers = async (params = {}) => {
//   const response = await axiosInstance.get(
//     "/admin/customers/pending/",
//     { params } // page, limit, search, area
//   );
//   return response.data;
// };

// export const fetchCustomerDetails = async (customer_id) => {
//   const response = await axiosInstance.get(`/admin/customers/${customer_id}/`);
//   return response.data;
// };

// // Fetch approved customers
// export const fetchApprovedCustomers = async (params = {}) => {
//   const response = await axiosInstance.get("/admin/customers/approved/", {
//     params,
//   });
//   return response.data; // { count, next, previous, results }
// };




// // 🔹 GET pending customers
// export const getPendingCustomers = async (params) => {
//   const res = await axiosInstance.get("/admin/customers/pending/", {
//     params,
//   });
//   return res.data;
// };



// //Approve customer request
// // export const approveCustomer = async (customer_id) => {
// //   const response = await axiosInstance.put(
// //     `/admin/customers/${customer_id}/approve/`,
// //     {
// //       is_approved: true,
// //     }
// //   );
// //   return response.data;
// // };

// export const approveCustomer = async (customer_id, isApproved = true) => {
//   const response = await axiosInstance.put(
//     `/admin/customers/${customer_id}/approve/`,
//     {
//       is_approved: isApproved,
//     }
//   );
//   return response.data;
// };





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
export const approveCustomer = async (customer_id, isApproved = true) => {
  try {
    const url = `/admin/customers/${customer_id}/approve/`;

    console.log("Approve API called");
    console.log("Request URL:", url);
    console.log("Customer ID:", customer_id);
    console.log("Approval Status:", isApproved);

    const response = await axiosInstance.patch(
      url,
      { is_approved: isApproved },
      { headers: { "Content-Type": "application/json" } }
    );

    console.log("Success Response:", response.data);

    return response.data;

  } catch (error) {
    console.error("Approve Customer Error:", error.message);
    console.error("Full Error:", error);

    if (error.response) {
      console.error("Backend Response:", error.response.data);
      console.error("Status:", error.response.status);
    } else if (error.request) {
      console.error("No response received from server");
    }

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

    // API returns array directly
    const normalized = response.data.map((c) => ({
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