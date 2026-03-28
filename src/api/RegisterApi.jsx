
import axiosInstance from "./axiosInstance"

export const registerAdmin = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/register/",
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
  return response.data;
};