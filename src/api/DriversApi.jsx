import axiosInstance from "./axiosInstance";

export const fetchAllDrivers = async () => {
  const response = await axiosInstance.get("/admin/drivers/");
  console.log(response,"ressssssss");
  return response.data;
};


// Create a new driver
export const createDriver = async (formData) => {
  const response = await axiosInstance.post("/admin/drivers/create/", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// api/DriversApi.js
// export const updateDriver = (id, payload) => {
//   return axiosInstance.patch(`/admin/drivers/${id}/`, payload);
// };


export const updateDriver = (id, payload) => {
  return axiosInstance.put(`/admin/drivers/${id}/update/`, payload);
};

//active inactive
export const updateDriverStatus = async (id, isActive) => {
  const response = await axiosInstance.patch(
    `/admin/drivers/${id}/status/`,
    { is_active: isActive }
  );
  return response.data;
};


export const deleteDriver = async (id) => {
  const response = await axiosInstance.delete(`/admin/drivers/${id}/delete/`);
  return response.data;
};