import axiosInstance from "./axiosInstance";

// ✅ FETCH ALL WATERCANS
export const fetchAllWatercans = async () => {
  const response = await axiosInstance.get("/admin/watercans/");
  console.log(response)
  return response.data;
};

// ✅ FETCH SINGLE WATERCAN
export const fetchWatercanById = async (id) => {
  const response = await axiosInstance.get(`/admin/watercans/${id}/`);
  return response.data;
};

// ✅ UPDATE WATERCAN
export const updateWatercan = async (id, payload) => {
  const response = await axiosInstance.put(
    `/admin/watercans/${id}/update/`,
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data", // ✅ important for image
      },
    }
  );

  return response.data;
};

// ✅ CREATE WATERCAN
export const createWatercan = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/watercans/create/",
    payload,
    {
      headers: {
        "Content-Type": "multipart/form-data", // ✅ required for image
      },
    }
  );

  return response.data;
};

// ✅ DELETE WATERCAN
export const deleteWatercan = async (id) => {
  const response = await axiosInstance.delete(
    `/admin/watercans/${id}/delete/`
  );
  return response.data;
};