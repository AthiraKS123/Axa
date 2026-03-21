import React, { useEffect, useState } from "react";
import { fetchAddons, createAddon,deleteAddon  } from "../../api/AddonsApi";
import CreateAddons from "./CreateAddons";
import Swal from "sweetalert2";

const Addons = () => {
  const [addons, setAddons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);
  

  // ✅ LOAD ADDONS (FIXED NORMALIZATION)
  const loadAddons = async () => {
    try {
      const data = await fetchAddons();

      console.log("API DATA:", data);

      const normalized = Array.isArray(data)
        ? data
        : Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data?.results)
        ? data.results
        : [];

      setAddons(normalized);
    } catch (err) {
      console.error(err);
      setError("Failed to load addons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddons();
  }, []);



  const handleDelete = async (id) => {
  const result = await Swal.fire({
    title: "Delete Addon?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#ef4444",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, delete",
    cancelButtonText: "Cancel",
  });

  if (!result.isConfirmed) return;

  try {
    await deleteAddon(id);

    // ✅ Update UI instantly
    setAddons((prev) => prev.filter((item) => item.id !== id));

    Swal.fire({
      icon: "success",
      title: "Deleted!",
      text: "Addon deleted successfully",
      timer: 1500,
      showConfirmButton: false,
    });
  } catch (err) {
    console.error(err);

    Swal.fire({
      icon: "error",
      title: "Error",
      text: "Failed to delete addon",
    });
  }
};
  // ✅ ADD ADDON
const handleSuccess = (addon) => {
  if (editData) {
    // ✅ UPDATE UI
    setAddons((prev) =>
      prev.map((item) => (item.id === addon.id ? addon : item))
    );
  } else {
    // ✅ CREATE UI
    setAddons((prev) => [addon, ...prev]);
  }

  setShowModal(false);
  setEditData(null);
};



  // ✅ LOADING
  if (loading) {
    return (
      <div className="flex justify-center items-center h-full text-gray-500">
        Loading addons...
      </div>
    );
  }

  // ✅ ERROR
  if (error) {
    return (
      <div className="text-center text-red-500 mt-10">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Addons
          </h1>
          <p className="text-sm text-gray-500">
            Manage all store addons here
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="px-5 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
        >
          + Add Addon
        </button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addons.map((addon) => (
          <div
            key={addon.id}
            className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
          >
            {/* IMAGE */}
            {addon.image ? (
              <img
                src={addon.image}
                alt={addon.name}
                className="w-full h-40 object-cover"
              />
            ) : (
              <div className="w-full h-40 bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
                No Image
              </div>
            )}

            {/* CONTENT */}
            <div className="p-5">
              {/* TITLE + BADGE */}
              <div className="flex justify-between items-start mb-2">
                <h2 className="font-semibold text-gray-800 text-sm">
                  {addon.name}
                </h2>

                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    addon.one_time
                      ? "bg-green-100 text-green-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {addon.one_time ? "One Time" : "Recurring"}
                </span>
              </div>

              {/* CATEGORY */}
              <p className="text-xs text-gray-500 mb-1">
                Category: {addon.category_name || "N/A"}
              </p>

              {/* DESCRIPTION */}
              <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                {addon.description || "No description available"}
              </p>

              {/* PRICE */}
              <p className="text-lg font-bold text-gray-900">
                ₹ {addon.price}
              </p>
             <button
  onClick={() => {
    setEditData(addon);
    setShowModal(true);
  }}
  className="mt-3 inline-flex items-center justify-center px-4 py-1.5 text-xs font-medium text-blue-600 border border-blue-500 rounded-full hover:bg-blue-500 hover:text-white transition-all duration-200"
>
  Edit
</button>
<button
  onClick={() => handleDelete(addon.id)}
  className="flex-1 ml-2 inline-flex items-center justify-center px-3 py-1.5 text-xs font-medium text-red-600 border border-red-500 rounded-full hover:bg-red-500 hover:text-white transition"
>
  Delete
</button>
            </div>
          
          </div>

        ))}

        {/* EMPTY STATE */}
        {addons.length === 0 && (
          <div className="col-span-full text-center text-gray-500 py-10">
            No addons found
          </div>
        )}
      </div>

      {showModal && (
  <CreateAddons
    onClose={() => {
      setShowModal(false);
      setEditData(null);
    }}
    onSuccess={handleSuccess}
    editData={editData}
  />
)}
    </div>
  );
};

export default Addons;