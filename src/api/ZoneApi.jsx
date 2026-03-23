import axiosInstance from "./axiosInstance";

export const createZone = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/zone/create/",
    payload
  );
  return response.data;
};


export const fetchAllZones = async () => {
  const response = await axiosInstance.get("/admin/zone/");
  return response.data;
};

export const fetchZoneById = async (id) => {
  const response = await axiosInstance.get(`/admin/zone/${id}/`);
  return response.data;
};