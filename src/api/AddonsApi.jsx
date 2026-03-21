import axiosInstance from "./axiosInstance";


// ✅ GET all addons
export const fetchAddons = async () => {
  const response = await axiosInstance.get("/admin/addons/");
  return response.data;
};


export const createAddon = async (payload) => {
  const formData = new FormData();

  formData.append("category", payload.category); // number
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("price", payload.price); // string "450.00"

  // ✅ IMPORTANT: send boolean directly
  formData.append("one_time", payload.one_time);

  if (payload.image) {
    formData.append("image", payload.image);
  }

  // ✅ DEBUG (remove later)
  for (let pair of formData.entries()) {
    console.log(pair[0], pair[1]);
  }

  const response = await axiosInstance.post(
    "/admin/addons/create/",
    formData
  );

  return response.data;
};



export const updateAddon = async (id, payload) => {
  const formData = new FormData();

  formData.append("category", payload.category);
  formData.append("name", payload.name);
  formData.append("description", payload.description);
  formData.append("price", payload.price);
  formData.append("one_time", payload.one_time);

  // ✅ Only send image if new file selected
  if (payload.image instanceof File) {
    formData.append("image", payload.image);
  }

  const response = await axiosInstance.put(
    `/admin/addons/${id}/update/`,
    formData,
    {
      headers: { "Content-Type": "multipart/form-data" },
    }
  );

  return response.data;
};


export const deleteAddon = async (id) => {
  const response = await axiosInstance.delete(
    `/admin/addons/${id}/delete/`
  );
  return response.data;
};