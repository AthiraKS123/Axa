import axiosInstance from "./axiosInstance";

export const registerAdmin = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/register/",
    payload
  );
  return response.data;
};
