import axiosInstance from "./axiosInstance";

// export const loginAdmin = async (payload) => {
//   const response = await axiosInstance.post("/admin/login/", payload);

//   // ✅ STORE TOKEN
//   if (response.data.token) {
//     localStorage.setItem("token", response.data.token);
//   }

//   return response.data;
// };




export const loginAdmin = async (payload) => {
  // 🧹 Clear EVERYTHING from previous sessions
  localStorage.clear();

  const response = await axiosInstance.post("/admin/login/", payload);

  if (response.data.access) {
    localStorage.setItem("accessToken", response.data.access);
  }

  if (response.data.refresh) {
    localStorage.setItem("refreshToken", response.data.refresh);
  }

  if (response.data.user) {
    localStorage.setItem("adminUser", JSON.stringify(response.data.user));
  }

  return response.data;
};





export const logoutAdmin = async () => {
  try {
    const refreshToken = localStorage.getItem("refreshToken");

    if (refreshToken) {
      await axiosInstance.post(
        "/admin/logout/",
        { refresh: refreshToken },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );
    }
  } catch (error) {
    console.error("Logout API failed:", error);
  } finally {
    // 🧹 ALWAYS clear everything
    localStorage.clear();
  }
};

