import { useState } from "react";
import { loginAdmin } from "../api/LoginApi";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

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

    if (!formData.username.trim()) {
      newErrors.username = "Username is required";
    }

    if (!formData.password.trim()) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    return newErrors;
  };

  // const handleSubmit = async () => {
  //   try {
  //     setLoading(true);

  //     const res = await loginAdmin(formData); // API handles storage

  //     if (!res?.access) {
  //       alert("Login failed");
  //       return;
  //     }

  //     navigate("/dashboard");
  //   } catch (error) {
  //     console.error(error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const handleSubmit = async () => {
    const validationErrors = validate();

    // ❌ If errors exist → stop API call
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);

      const res = await loginAdmin(formData);

      if (!res?.access) {
        setErrors({ password: "Invalid username or password" });
        return;
      }

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      if (error?.response?.status === 401) {
        setErrors({ password: "Invalid username or password" });
      } else {
        alert("Login failed");
      }
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 overflow-hidden ">
      {/* <header className="h-20 bg-white/70 backdrop-blur-md flex items-center justify-end px-8 border-b border-gray-100"></header> */}

      {/* <div className="grid h-[calc(100vh-5rem)] lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]"> */}
      <div className="grid h-screen lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">
        {/* LEFT */}
        {/* <div className="flex items-center justify-center px-6"> */}
        <div className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Login
            </h1>
            <p className="text-gray-500 mb-8 text-sm">
              Please login to access your dashboard
            </p>

            {/* FORM CARD */}
            <div className="bg-white/80 backdrop-blur-lg border border-gray-100 rounded-2xl shadow-xl p-8 sm:p-10 transition">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Login to your dashboard
              </h2>

              {/* Username */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Username
                </label>
                <input
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  type="text"
                  placeholder="Enter your username"
                  className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 text-sm shadow-sm transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                />
                {errors.username && (
                  <p className="text-xs text-red-500 mt-1">{errors.username}</p>
                )}
              </div>

              {/* Password */}
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>

                <div className="relative">
                  <input
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    autoComplete="new-password"
                    className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-3 pr-12 text-sm shadow-sm transition focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none"
                  />

                  {/* Eye Icon */}
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center text-gray-400 hover:text-gray-600 transition"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                )}
              </div>

              {/* Button */}
              <button
                onClick={handleSubmit}
                disabled={loading || !formData.username || !formData.password}
                className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                {loading ? "Logging in..." : "Login As Admin"}
              </button>
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  Not registered?{" "}
                  <button
                    onClick={() => navigate("/register")}
                    className="text-blue-600 font-medium hover:underline"
                  >
                    Create an account
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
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
