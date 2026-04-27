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
    phone_number: "",
    admin_role: "",
    address: "",
    profile_image: null,
  });

  const [errors, setErrors] = useState({});

  const inputStyle =
    "w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none";

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });

    setErrors({ ...errors, [name]: "" });
  };

 const validate = () => {
  const newErrors = {};

  // FIRST NAME
  if (!formData.first_name.trim()) {
    newErrors.first_name = "First name is required";
  } else if (formData.first_name.length < 2) {
    newErrors.first_name = "Minimum 2 characters required";
  }

  // LAST NAME
  if (!formData.last_name.trim()) {
    newErrors.last_name = "Last name is required";
  }

  // EMAIL
  if (!formData.email.trim()) {
    newErrors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
  ) {
    newErrors.email = "Invalid email format";
  }

  // USERNAME
  if (!formData.username.trim()) {
    newErrors.username = "Username is required";
  } else if (formData.username.length < 4) {
    newErrors.username = "Minimum 4 characters required";
  }
if (!formData.password) {
  newErrors.password = "Password is required";
} else if (formData.password.length < 6) {
  newErrors.password = "Password must be at least 6 characters";
}

  // PHONE NUMBER (India format)
  if (!formData.phone_number.trim()) {
    newErrors.phone_number = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(formData.phone_number)) {
    newErrors.phone_number = "Enter valid 10-digit Indian number";
  }

  // ROLE
  if (!formData.admin_role) {
    newErrors.admin_role = "Select a role";
  }

  // ADDRESS
  if (!formData.address.trim()) {
    newErrors.address = "Address is required";
  } else if (formData.address.length < 10) {
    newErrors.address = "Address too short";
  }

  // PROFILE IMAGE
  if (formData.profile_image) {
    const file = formData.profile_image;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    if (!allowedTypes.includes(file.type)) {
      newErrors.profile_image = "Only JPG/PNG allowed";
    }

    if (file.size > 2 * 1024 * 1024) {
      newErrors.profile_image = "Max size is 2MB";
    }
  }

  return newErrors;
};
  const handleSubmit = async () => {
    const errs = validate();
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (formData[key]) data.append(key, formData[key]);
      });

      const res = await registerAdmin(data);

      alert(res.message || "Admin registered successfully");
      navigate("/login");
    } catch (error) {
      console.error(error);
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
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-blue-50 py-10">
      <div className="grid lg:grid-cols-[3fr_2fr] xl:grid-cols-[4fr_2fr]">

        {/* FORM */}
        <div className="flex justify-center px-4">
          <div className="w-full max-w-lg">

            <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Admin Registration
            </h1>

            {/* SCROLLABLE CARD */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto">

              <div className="grid grid-cols-2 gap-4">

                {/* FIRST NAME */}
                <div>
                  <input
                    name="first_name"
                    placeholder="First Name"
                    value={formData.first_name}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.first_name}</p>
                </div>

                {/* LAST NAME */}
                <div>
                  <input
                    name="last_name"
                    placeholder="Last Name"
                    value={formData.last_name}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.last_name}</p>
                </div>

                {/* PHONE */}
                <div className="col-span-2">
                  <input
                    name="phone_number"
                    placeholder="Phone Number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.phone_number}</p>
                </div>

                {/* EMAIL */}
                <div className="col-span-2">
                  <input
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.email}</p>
                </div>

                {/* ROLE */}
                <div className="col-span-2">
                  <select
                    name="admin_role"
                    value={formData.admin_role}
                    onChange={handleChange}
                    className={inputStyle}
                  >
                    <option value="">Select Role</option>
                    <option value="super_admin">Super Admin</option>
                    <option value="admin">Admin</option>
                  </select>
                  <p className="text-xs text-red-500">{errors.admin_role}</p>
                </div>

                {/* ADDRESS */}
                <div className="col-span-2">
                  <input
                    name="address"
                    placeholder="Address"
                    value={formData.address}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.address}</p>
                </div>

                {/* USERNAME */}
                <div className="col-span-2">
                  <input
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    className={inputStyle}
                  />
                  <p className="text-xs text-red-500">{errors.username}</p>
                </div>

                {/* PASSWORD */}
                <div className="col-span-2 relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`${inputStyle} pr-10`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                  <p className="text-xs text-red-500">{errors.password}</p>
                </div>

                {/* FILE */}
                <div className="col-span-2">
                  <label className="text-xs text-gray-600 mb-1 block">
                    Profile Image
                  </label>
                  <input
                    type="file"
                    name="profile_image"
                    onChange={handleChange}
                    className="text-sm"
                  />
                  <p className="text-xs text-red-500">{errors.profile_image}</p>
                </div>
              </div>

              {/* STICKY BUTTON */}
              <div className="sticky bottom-0 bg-white pt-4 mt-6">
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className={`w-full rounded-lg py-3 text-white font-semibold transition
                    ${
                      loading
                        ? "bg-gray-400"
                        : "bg-gradient-to-r from-blue-600 to-violet-600 hover:scale-[1.02]"
                    }`}
                >
                  {loading ? "Registering..." : "Register Admin"}
                </button>
              </div>

              {/* LOGIN */}
              <p className="text-center text-sm text-gray-500 mt-4">
                Already have an account?{" "}
                <span
                  onClick={() => navigate("/login")}
                  className="text-blue-600 cursor-pointer font-medium"
                >
                  Login
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* IMAGE */}
        <div className="hidden lg:block h-full">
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