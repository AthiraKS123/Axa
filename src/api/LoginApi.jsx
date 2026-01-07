import axiosInstance from "./axiosInstance";

export const loginAdmin = async (payload) => {
  const response = await axiosInstance.post("/admin/login/", payload);
  return response.data;
};
