

// axiosInstance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default axiosInstance;



// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: import.meta.env.VITE_API_BASE_URL,
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// axiosInstance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (
//     token &&
//     !config.url.includes("/login") &&
//     !config.url.includes("/register")
//   ) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default axiosInstance;






// import axios from "axios";

// const axiosInstance = axios.create({
//   baseURL: "/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// axiosInstance.interceptors.request.use((config) => {
//   const token = localStorage.getItem("Token");

//   if (
//     token &&
//     !config.url.includes("/login") &&
//     !config.url.includes("/register")
//   ) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default axiosInstance;






// const axiosInstance = axios.create({
//   baseURL: "http://192.168.1.63:8003/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });


import axios from "axios";

const axiosInstance = axios.create({
  // baseURL: "https://axas.archanastones.in/api",
  // baseURL: "http://192.168.1.44:8000/api",
  baseURL: "http://192.168.1.87:8005/api",

});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken"); // ✅ CORRECT KEY

    if (
      accessToken &&
      !config.url.includes("/login") &&
      !config.url.includes("/register")
    ) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;