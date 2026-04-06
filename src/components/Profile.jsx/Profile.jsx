import React, { useEffect, useState } from "react";
import {
  fetchProfile,
  updateProfile,
  changePassword,
} from "../../api/ProfileApi";
import { logoutAdmin } from "../../api/LoginApi";
import { useNavigate } from "react-router-dom";
import { FiEye, FiEyeOff } from "react-icons/fi";

const Profile = () => {
  const [profile, setProfile] = useState(null);

  const [form, setForm] = useState({
    phone_number: "",
    address: "",
    profile_image: null,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const [passwordForm, setPasswordForm] = useState({
    old_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [showPassword, setShowPassword] = useState({
    old_password: false,
    new_password: false,
    confirm_password: false,
  });

  const togglePasswordVisibility = (field) => {
    setShowPassword((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };
  const [changingPassword, setChangingPassword] = useState(false);

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleChangePassword = async () => {
    try {
      setChangingPassword(true);

      if (passwordForm.new_password !== passwordForm.confirm_password) {
        alert("Passwords do not match");
        return;
      }

      await changePassword(passwordForm);

      alert("Password changed successfully");

      setPasswordForm({
        old_password: "",
        new_password: "",
        confirm_password: "",
      });

      setShowPasswordModal(false);
    } catch (err) {
      console.error(err);
      alert("Failed to change password");
    } finally {
      setChangingPassword(false);
    }
  };

  const navigate = useNavigate();

  // 🔹 Logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logoutAdmin();
      navigate("/login");
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      setLoggingOut(false);
    }
  };

  // 🔹 Fetch profile
  useEffect(() => {
    const getProfile = async () => {
      try {
        const data = await fetchProfile();
        setProfile(data);

        setForm({
          phone_number: data.phone_number || "",
          address: data.address || "",
          profile_image: null,
        });
      } catch {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  // 🔹 Handle input
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "profile_image") {
      setForm((prev) => ({ ...prev, profile_image: files[0] }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  // 🔹 Update profile
  const handleUpdate = async () => {
    try {
      setSaving(true);

      const formData = new FormData();
      formData.append("phone_number", form.phone_number);
      formData.append("address", form.address);

      if (form.profile_image) {
        formData.append("profile_image", form.profile_image);
      }

      await updateProfile(formData);

      // 🔥 Fetch fresh full data
      const freshProfile = await fetchProfile();
      setProfile(freshProfile);

      setEditing(false);
      setEditing(false);
    } catch (err) {
      console.error(err);
      alert("Update failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading)
    return <div className="text-center mt-10 text-gray-500">Loading...</div>;

  if (error)
    return <div className="text-center mt-10 text-red-500">{error}</div>;

  const [firstName = "", lastName = ""] = profile.full_name?.split(" ") || [];

  const initials = `${firstName[0] || ""}${lastName[0] || ""}`.toUpperCase();

  return (
    <div className="max-w-3xl mx-auto mt-10 px-4">
      {/* Top Card */}
      <div className="bg-white rounded-2xl shadow-md p-6 flex items-center gap-6">
        {profile.profile_image ? (
          <img
            src={profile.profile_image}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover border"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold">
            {initials}
          </div>
        )}

       <div>
  <h2 className="text-xl font-semibold">
    {profile.full_name || "N/A"}
  </h2>

  <p className="text-gray-500 text-sm">
    {profile.email}
  </p>

  <div className="flex items-center gap-2 mt-1">
    <span className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700">
      {profile.admin_role}
    </span>

    {/* <span className="text-gray-500 text-sm">
      {profile.phone_number || "No phone"}
    </span> */}
  </div>

  <span
    className={`inline-block mt-2 px-3 py-1 text-xs rounded-full ${
      profile.is_active
        ? "bg-green-100 text-green-700"
        : "bg-red-100 text-red-600"
    }`}
  >
    {profile.is_active ? "Active" : "Inactive"}
  </span>
</div>
      </div>

      {/* Details Card */}
      <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
        <h3 className="text-lg font-semibold mb-4">Profile Details</h3>

        {editing ? (
          <div className="grid gap-4">
            {/* Phone */}
            <input
              type="text"
              name="phone_number"
              value={form.phone_number}
              onChange={handleChange}
              placeholder="Phone Number"
              className="border p-2 rounded"
            />

            {/* Address */}
            <input
              type="text"
              name="address"
              value={form.address}
              onChange={handleChange}
              placeholder="Address"
              className="border p-2 rounded"
            />

            {/* Image */}
            <input
              type="file"
              name="profile_image"
              onChange={handleChange}
              className="border p-2 rounded"
            />

            {form.profile_image && (
              <p className="text-xs text-gray-500">
                Selected: {form.profile_image.name}
              </p>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleUpdate}
                disabled={saving}
                className="bg-green-600 text-white px-4 py-2 rounded"
              >
                {saving ? "Saving..." : "Save"}
              </button>

              <button
                onClick={() => setEditing(false)}
                className="bg-gray-400 text-white px-4 py-2 rounded"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-gray-400">Username</p>
              <p className="font-medium mt-1">{profile.username}</p>
            </div>

            <div>
              <p className="text-gray-400">Email</p>
              <p className="font-medium mt-1">{profile.email}</p>
            </div>

            <div>
              <p className="text-gray-400">Phone</p>
              <p className="font-medium mt-1">
                {profile.phone_number || "N/A"}
              </p>
            </div>

            <div>
              <p className="text-gray-400">Address</p>
              <p className="font-medium mt-1">{profile.address || "N/A"}</p>
            </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      {/* <div className="mt-6 flex justify-between items-center">
        <button
          onClick={() => setEditing(true)}
          className="min-w-[130px] px-5 py-2.5 bg-blue-600 text-white rounded-xl"
        >
          Edit Profile
        </button>

        <button
          onClick={() => setShowPasswordModal(true)}
          className="text-blue-600 underline text-sm"
        >
          Change Password
        </button>
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="min-w-[130px] bg-red-500 px-5 py-2.5 rounded-xl text-white"
        >
          {loggingOut ? "Logging out..." : "Logout"}
        </button>
      </div> */}

      <div className="mt-6 flex justify-between items-center">
        {/* Left side */}
        <button
          onClick={() => setEditing(true)}
          className="min-w-[130px] px-5 py-2.5 bg-blue-600 text-white rounded-xl"
        >
          Edit Profile
        </button>

        {/* Right side group */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowPasswordModal(true)}
            className="text-sm  text-gray-600 hover:text-blue-600 transition"
          >
            Change Password
          </button>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="min-w-[130px] bg-red-500 px-5 py-2.5 rounded-xl text-white"
          >
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </div>
      {showPasswordModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          {" "}
          <div className="bg-white w-full max-w-md rounded-xl p-6">
            <h2 className="text-lg font-semibold mb-4">Change Password</h2>

            <div className="grid gap-3">
              <div className="relative">
                <input
                  type={showPassword.old_password ? "text" : "password"}
                  name="old_password"
                  value={passwordForm.old_password}
                  onChange={handlePasswordChange}
                  placeholder="Old Password"
                  className="w-full border p-2 rounded pr-10"
                />

                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("old_password")}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword.old_password ? (
                    <FiEyeOff size={18} />
                  ) : (
                    <FiEye size={18} />
                  )}
                </button>
              </div>

              <div className="relative">
                <input
                  type={showPassword.new_password ? "text" : "password"}
                  name="new_password"
                  value={passwordForm.new_password}
                  onChange={handlePasswordChange}
                  placeholder="New Password"
                  className="w-full border p-2 rounded pr-10"
                />

                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("new_password")}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword.new_password ? (
                    <FiEyeOff size={18} />
                  ) : (
                    <FiEye size={18} />
                  )}
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword.confirm_password ? "text" : "password"}
                  name="confirm_password"
                  value={passwordForm.confirm_password}
                  onChange={handlePasswordChange}
                  placeholder="Confirm Password"
                  className="w-full border p-2 rounded pr-10"
                />

                <button
                  type="button"
                  onClick={() => togglePasswordVisibility("confirm_password")}
                  className="absolute right-3 top-2.5 text-gray-500"
                >
                  {showPassword.confirm_password ? (
                    <FiEyeOff size={18} />
                  ) : (
                    <FiEye size={18} />
                  )}
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-5">
              <button
                onClick={() => setShowPasswordModal(false)}
                className="px-4 py-2 bg-gray-300 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleChangePassword}
                disabled={changingPassword}
                className="px-4 py-2 bg-purple-600 text-white rounded"
              >
                {changingPassword ? "Updating..." : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
