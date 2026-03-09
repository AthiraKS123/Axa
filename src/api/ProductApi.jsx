import axios from "axios";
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
    "/admin/products/",
    formData,
    { headers: { "Content-Type": "multipart/form-data" } }
  );
  return res.data;
};
