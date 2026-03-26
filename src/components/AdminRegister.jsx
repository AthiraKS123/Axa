import { useState } from "react";
import { registerAdmin } from "../api/RegisterApi";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function AdminRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    username: "",
    password: "",
  });

  const [errors, setErrors] = useState({}); // For inline error messages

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

  // Validate fields before submit
  const validate = () => {
    const newErrors = {};
    if (!formData.first_name.trim()) newErrors.first_name = "First Name is required";
    if (!formData.last_name.trim()) newErrors.last_name = "Last Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.username.trim()) newErrors.username = "Username is required";
    if (!formData.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = async () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return; // Stop submission
    }

    try {
      setLoading(true);
      const res = await registerAdmin(formData);
      alert(res.message); // Success message

      navigate("/login");

      // Reset form
      setFormData({
        first_name: "",
        last_name: "",
        email: "",
        username: "",
        password: "",
      });
      setErrors({});
    } catch (error) {
      console.error(error);
      // Display backend errors inline if available
      if (error?.response?.data) {
        setErrors(error.response.data);
      } else {
        alert("Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // <div className="h-screen bg-white overflow-hidden">

    <div className="h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 overflow-hidden">
     
      {/* <div className="grid h-[calc(100vh-5rem)] lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]"> */}
      <div className="grid h-screen lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">
        {/* <div className="flex items-center justify-center bg-violet-50 px-6">
         */}
         <div className="flex items-center justify-center px-6 py-10">
          <div className="w-full max-w-lg">
            <h1 className="text-[26px] font-bold text-gray-900 mb-9">
              Admin Registration
            </h1>
            {/* <p className="text-sm text-gray-600 mb-5 max-w-sm">
              Create your administrator account.
            </p> */}

            {/* <div className="bg-white rounded-3xl shadow-[0_24px_50px_-18px_rgba(0,0,0,0.15)] p-8"> */}

            <div className="bg-white/80 backdrop-blur-lg border border-gray-100 rounded-2xl shadow-xl p-8 sm:p-10">
              <h2 className="text-sm font-semibold text-gray-900 mb-4">
                Register new admin
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {/* First Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    First Name
                  </label>
                  <input
                    name="first_name"
                    value={formData.first_name}
                    onChange={handleChange}
className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"                  />
                  {errors.first_name && (
                    <p className="text-xs text-red-500 mt-1">{errors.first_name}</p>
                  )}
                </div>

                {/* Last Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Last Name
                  </label>
                  <input
                    name="last_name"
                    value={formData.last_name}
                    onChange={handleChange}
className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"                  />
                  {errors.last_name && (
                    <p className="text-xs text-red-500 mt-1">{errors.last_name}</p>
                  )}
                </div>

                {/* Email */}
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"                  />
                  {errors.email && (
                    <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Username */}
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Username
                  </label>
                  <input
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"                  />
                  {errors.username && (
                    <p className="text-xs text-red-500 mt-1">{errors.username}</p>
                  )}
                </div>

                {/* Password */}
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      name="password"
                      type={showPassword ? "text" : "password"}
                      value={formData.password}
                      onChange={handleChange}
                      className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 text-sm focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      // className="absolute inset-y-0 right-3 text-gray-400"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {/* {showPassword ? "🙈" : "👁"} */}

                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-xs text-red-500 mt-1">{errors.password}</p>
                  )}
                </div>
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                // className="mt-5 w-full rounded-md bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 focus:ring-4 focus:ring-blue-300"
                className="mt-6 w-full rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 py-3 text-sm font-semibold text-white shadow-lg transition hover:opacity-90 active:scale-[0.98] focus:outline-none focus:ring-4 focus:ring-blue-200"
              >
                {loading ? "Registering..." : "Register Admin"}
              </button>
              <div className="mt-6 text-center">
  <p className="text-sm text-gray-600">
    Already have an account?{" "}
    <span
      onClick={() => navigate("/login")}
      className="text-blue-600 font-medium hover:underline cursor-pointer"
    >
      Login
    </span>
  </p>
</div>
            </div>
          </div>
        </div>

        {/* Image section (unchanged) */}
        <div className="hidden lg:block h-full overflow-hidden">
          <img
            src="/Login-reg.png"
            alt="Register"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
