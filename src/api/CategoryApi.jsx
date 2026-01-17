import axiosInstance from "./axiosInstance";

export const fetchAllCategories = async () => {
  const response = await axiosInstance.get("/admin/categories");
  return response.data; // this is the array
};


export const addNewCategory = async (payload) => {
  const response = await axiosInstance.post(
    "/admin/categories/",
    {
      name: payload.name,
      description: payload.description
    }
  );
  return response.data;
};

// ✅ Fetch single category by ID
export const fetchCategoryById = async (categoryId) => {
  const response = await axiosInstance.get(
    `/admin/categories/${categoryId}/`
  );
  return response.data;
};


// ✅ Delete category by ID
export const deleteCategory = async (categoryId) => {
  const response = await axiosInstance.delete(
    `/admin/categories/${categoryId}/`
  );
  return response.data;
};
