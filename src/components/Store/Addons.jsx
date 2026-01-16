import React, { useEffect, useState } from "react";
import { fetchAddons, createAddon } from "../../api/AddonsApi";
import CreateAddons from "./CreateAddons";

const Addons = () => {
  const [addons, setAddons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const loadAddons = async () => {
    try {
      const data = await fetchAddons();
      setAddons(data);
    } catch (err) {
      setError("Failed to load addons");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddons();
  }, []);

  const handleAddAddon = async (payload) => {
    try {
      const newAddon = await createAddon(payload);
      setAddons((prev) => [newAddon, ...prev]);
      setShowModal(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add addon");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-full text-gray-500">
        Loading addons...
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">Addons</h1>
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

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {addons.map((addon) => (
          <div
            key={addon.id}
            className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between mb-3">
              <h2 className="font-semibold text-gray-800">{addon.name}</h2>
              <span
                className={`text-xs px-3 py-1 rounded-full ${
                  addon.one_time
                    ? "bg-green-100 text-green-600"
                    : "bg-blue-100 text-blue-600"
                }`}
              >
                {addon.one_time ? "One Time" : "Recurring"}
              </span>
            </div>

            <p className="text-2xl font-bold text-gray-900 mb-4">
              ₹ {addon.price}
            </p>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <CreateAddons
          onClose={() => setShowModal(false)}
          onSuccess={handleAddAddon}
        />
      )}
    </div>
  );
};

export default Addons;
