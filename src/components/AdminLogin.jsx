import { useState } from "react";
import { loginAdmin } from "../api/LoginApi";
import { useNavigate } from "react-router-dom";

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    // Clear error on change
    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  // Validate form
  const validate = () => {
    const newErrors = {};
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  // const handleSubmit = async () => {
  //   const validationErrors = validate();
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //     return;
  //   }

  //   try {
  //     setLoading(true);

  //     const res = await loginAdmin(formData);
  //     console.log("LOGIN RESPONSE:", res);

  //     // ✅ ACCESS TOKEN (required)
  //     if (res?.access) {
  //       localStorage.setItem("Token", res.access);
  //     } else {
  //       alert("Login failed: no access token");
  //       return;
  //     }

  //     // Optional
  //     if (res?.refresh) {
  //       localStorage.setItem("refreshToken", res.refresh);
  //     }

  //     if (res?.user) {
  //       localStorage.setItem("adminUser", JSON.stringify(res.user));
  //     }

  //     navigate("/dashboard");
  //   } catch (error) {
  //     console.error(error);
  //     if (error?.response?.status === 401) {
  //       setErrors({ password: "Invalid username or password" });
  //     } else {
  //       alert("Login failed");
  //     }
  //   } finally {
  //     setLoading(false);
  //   }
  // };



  const handleSubmit = async () => {
  try {
    setLoading(true);

    const res = await loginAdmin(formData); // API handles storage

    if (!res?.access) {
      alert("Login failed");
      return;
    }

    navigate("/dashboard");
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="h-screen bg-white overflow-hidden">
      <header className="h-20 bg-white flex items-center justify-end px-8 border-b border-gray-100">
        <button className="rounded-md bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:ring-4 focus:ring-blue-300">
          Contact Support
        </button>
      </header>

      <div className="grid h-[calc(100vh-5rem)] lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">
        <div className="flex items-center justify-center bg-violet-50 px-6">
          <div className="w-full max-w-lg">
            <h1 className="text-[28px] font-bold text-gray-900 mb-2">
              Admin Login
            </h1>
            <p className="text-[15px] leading-6 text-gray-600 mb-8 max-w-sm">
              Clarity gives you the blocks and components you need to create a
              truly professional website.
            </p>

            <div className="bg-white rounded-3xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.15)] p-8 sm:p-10">
              <h2 className="text-base font-semibold text-gray-900 mb-6">
                Login to your dashboard
              </h2>

              {/* Username */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Username
                </label>
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  type="text"
                  placeholder="@username"
                  className="w-full rounded-md border border-gray-300 px-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
                {errors.username && (
                  <p className="text-xs text-red-500 mt-1">{errors.username}</p>
                )}
              </div>

              {/* Password */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"}
                    placeholder="************"
                    className="w-full rounded-md border border-gray-300 px-4 py-3 pr-12 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                )}
              </div>

              {/* Login button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full rounded-md bg-blue-600 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-300"
              >
                {loading ? "Logging in..." : "Login As Admin"}
              </button>
            </div>
          </div>
        </div>

        <div className="hidden lg:block h-full overflow-hidden">
          <img
            src="/Login-reg.png"
            alt="Login Illustration"
            className="h-full w-full object-cover select-none"
          />
        </div>
      </div>
    </div>
  );
}
