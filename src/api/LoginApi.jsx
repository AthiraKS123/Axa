import axiosInstance from "./axiosInstance";

export const loginAdmin = async (payload) => {
  const response = await axiosInstance.post("/admin/login/", payload);

  // ✅ STORE TOKEN
  if (response.data.token) {
    localStorage.setItem("token", response.data.token);
  }

  return response.data;
};
