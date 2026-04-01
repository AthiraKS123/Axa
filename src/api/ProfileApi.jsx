import axiosInstance from "./axiosInstance"; // import your preconfigured axios instance

// Fetch admin profile
export const fetchProfile = async () => {
  try {
    const response = await axiosInstance.get("/admin/profile/");
    return response.data; // { id, username, first_name, last_name, email, role }
  } catch (error) {
    console.error("Error fetching profile:", error);
    throw error;
  }
};


export const updateProfile = async (formData) => {
  return await axiosInstance.put("/admin/profile/update/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const changePassword = async (data) => {
  try {
    const res = await axiosInstance.post(
      "/admin/change-password/",
      data
    );
    return res.data;
  } catch (err) {
    console.error("Change password error:", err);
    throw err;
  }
};