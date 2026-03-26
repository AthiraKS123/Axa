import axiosInstance from "./axiosInstance";

export const createZone = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/zone/create/",
    payload
  );
  return response.data;
};


// export const fetchAllZones = async () => {
//   const response = await axiosInstance.get("/admin/zone/");
//   return response.data;
// };

export const fetchAllZones = async (page = 1) => {
  const response = await axiosInstance.get(
    `/admin/zone/?page=${page}`
  );
  return response.data;
};

export const fetchZoneById = async (id) => {
  const response = await axiosInstance.get(`/admin/zone/${id}/`);
  return response.data;
};


export const updateZone = async (id, payload) => {
  const response = await axiosInstance.put(
    `/admin/zone/${id}/update/`,
    payload
  );
  return response.data;
};

export const deleteZone = async (id) => {
  const response = await axiosInstance.delete(
    `/admin/zone/${id}/delete/`
  );
  return response.data;
};