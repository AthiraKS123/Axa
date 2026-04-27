// // import axios from "axios";
// import axiosInstance from "./axiosInstance";

// export const fetchAllProducts = async () => {
//   try {
//     const response = await axiosInstance.get("/admin/products/");
//     console.log(response.data)
//     return response.data;
//   } catch (error) {
//     console.error(
//       "Error fetching products:",
//       error.response?.data || error.message
//     );
//     throw error; 
//   }
// };



// export const addNewProduct = async (formData) => {
//   const res = await axiosInstance.post(
//     "/admin/products/create/",
//     formData,
//     { headers: { "Content-Type": "multipart/form-data" } }
//   );
//   return res.data;
// };

// // ✅ NEW: product detail API
// export const fetchProductById = async (productId) => {
//   const response = await axiosInstance.get(`/admin/products/${productId}/`);
//   return response.data;
// };

// export const updateProduct = async (productId, formData) => {
//   const res = await axiosInstance.patch(
//     `/admin/products/${productId}/`,
//     formData,
//     { headers: { "Content-Type": "multipart/form-data" } }
//   );
//   return res.data;
// };
// export const deleteProduct = async (productId) => {
//   try {
//     const res = await axiosInstance.delete(
//       `/admin/products/${productId}/delete/`
//     );
//     return res.data;
//   } catch (error) {
//     console.error("FULL ERROR:", error.response);
//     console.log("DATA:", error.response?.data);
//     console.log("STATUS:", error.response?.status);
//     throw error;
//   }
// };







// import axios from "axios";
import axiosInstance from "./axiosInstance";

export const fetchAllProducts = async () => {
  try {
    const response = await axiosInstance.get("/admin/products/");
    console.log(response.data)
    return response.data;
  } catch (error) {
    console.error(
      "Error fetching products:",
      error.response?.data || error.message
    );
    throw error; 
  }
};



export const addNewProduct = async (formData) => {
  const res = await axiosInstance.post(
    "/admin/products/create/",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};

// ✅ NEW: product detail API
export const fetchProductById = async (productId) => {
  const response = await axiosInstance.get(`/admin/products/${productId}/`);
  return response.data;
};

export const updateProduct = async (productId, formData) => {
  const res = await axiosInstance.put(
    `/admin/products/${productId}/update/`,
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};

// ✅ DELETE product
export const deleteProduct = async (productId) => {
  const res = await axiosInstance.delete(
    `/admin/products/${productId}/delete/`
  );
  return res.data;
};