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
