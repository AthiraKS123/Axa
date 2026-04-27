import axiosInstance from "./axiosInstance";



// export const fetchAllDrivers = async (page = 1, search = "") => {
//   const response = await axiosInstance.get(
//     `/admin/drivers/?page=${page}&search=${search}`
//   );
//   return response.data;
// };





// Create a new driver



export const fetchAllDrivers = async (page = 1, search = "") => {
  const response = await axiosInstance.get(
    `/admin/drivers/?page=${page}&search=${search}`
  );
  return response.data;
};

export const createDriver = async (formData) => {
  try {
    const response = await axiosInstance.post(
      "/admin/drivers/create/",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    console.log("Full Response:", response);
    console.log("Status Code:", response.status);
    console.log("Response Data:", response.data);

    return response.data;
  } catch (error) {
    console.error("Error Response:", error.response);
    console.error("Status Code:", error.response?.status);
    console.error("Error Data:", error.response?.data);
    throw error;
  }
};

// api/DriversApi.js
// export const updateDriver = (id, payload) => {
//   return axiosInstance.patch(`/admin/drivers/${id}/`, payload);
// };


export const updateDriver = (id, payload) => {
  return axiosInstance.put(
    `/admin/drivers/${id}/update/`,
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );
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

export const assignZoneToDriver = async (driverId, payload) => {
  const response = await axiosInstance.post(
    `/admin/driver-zone/${driverId}/assign/`,
    payload
  );
  return response.data;
};

export const fetchDriverZone = async (driverId) => {
  const response = await axiosInstance.get(
    `/admin/driver-zone/${driverId}/`
  );
  return response.data;
};


export const removeDriverZone = async (zoneAssignId) => {
  const response = await axiosInstance.delete(
    `/admin/driver-zone/${zoneAssignId}/delete/`
  );
  return response.data;
};

export const updateDriverZone = async (zoneAssignId, payload) => {
  const response = await axiosInstance.put(
    `/admin/driver-zone/${zoneAssignId}/update/`,
    payload
  );
  return response.data;
};