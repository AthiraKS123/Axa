import axiosInstance from "./axiosInstance";

export const fetchAddons = async () => {
  const response = await axiosInstance.get("/addons/");
  return response.data;
};



// CREATE addon
export const createAddon = async (payload) => {
  const response = await axiosInstance.post("/addons/", payload);
  return response.data;
};