import React, { useEffect, useState } from "react";
import { fetchProfile } from "../../api/ProfileApi";
import { logoutAdmin } from "../../api/LoginApi";
import { useNavigate } from "react-router-dom";


const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

const handleLogout = async () => {
  try {
    await logoutAdmin(); // Calls your API and clears tokens
    navigate("/login");  // Redirect to login page
  } catch (err) {
    console.error("Logout failed:", err);
  }
};


  useEffect(() => {
    const getProfile = async () => {
      try {
        const data = await fetchProfile();
        setProfile(data);
      } catch (err) {
        setError("Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-full text-gray-500">
        Loading profile...
      </div>
    );

  if (error)
    return (
      <div className="text-red-500 flex justify-center items-center h-full">
        {error}
      </div>
    );

  // Get initials for avatar
  const initials = `${profile.first_name[0] || ""}${profile.last_name[0] || ""}`.toUpperCase();

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white rounded-xl shadow-md">
      <div className="flex items-center gap-6 border-b pb-4 mb-6">
        {/* Avatar */}
        <div className="h-20 w-20 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
          {initials}
        </div>
        {/* Name & Role */}
        <div>
          <h1 className="text-2xl font-semibold">
            {profile.first_name} {profile.last_name}
          </h1>
          <p className="text-gray-500">{profile.role}</p>
        </div>
      </div>

      {/* Profile Details */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-1">
          <p className="text-gray-400 text-sm">Username</p>
          <p className="font-medium">{profile.username}</p>
        </div>
        <div className="space-y-1">
          <p className="text-gray-400 text-sm">Email</p>
          <p className="font-medium">{profile.email}</p>
        </div>
        <div className="space-y-1">
          <p className="text-gray-400 text-sm">First Name</p>
          <p className="font-medium">{profile.first_name}</p>
        </div>
        <div className="space-y-1">
          <p className="text-gray-400 text-sm">Last Name</p>
          <p className="font-medium">{profile.last_name}</p>
        </div>
      </div>

      {/* Optional Action Buttons */}
      <div className="mt-8 flex gap-4">
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Edit Profile
        </button>
       <button
  onClick={handleLogout}
  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition"
>
  Logout
</button>

      </div>
    </div>
  );
};

export default Profile;
