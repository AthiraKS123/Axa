import axiosInstance from "./axiosInstance";

export const fetchAllCategories = async () => {
  const response = await axiosInstance.get("/admin/categories/");
  return response.data;
};

// ✅ CREATE CATEGORY
export const addNewCategory = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/categories/create/",
    {
      name: payload.name,
    }
  );

  return response.data;
};

// ✅ Fetch single category
export const fetchCategoryById = async (categoryId) => {
  const response = await axiosInstance.get(
    `/admin/categories/${categoryId}/`
  );

  return response.data;
};

export const deleteCategory = async (categoryId) => {
  const response = await axiosInstance.delete(
    `/admin/categories/${categoryId}/delete/`
  );
  return response.data;
};

// ✅ UPDATE CATEGORY
export const updateCategory = async (id, payload) => {
  const response = await axiosInstance.put(
    `/admin/categories/${id}/update/`,
    {
      name: payload.name,
      is_active: payload.is_active,
    }
  );

  return response.data;
};