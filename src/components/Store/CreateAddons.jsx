import React, { useState } from "react";

const CreateAddons = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    one_time: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.price) {
      alert("All fields are required");
      return;
    }

    await onSuccess({
      ...formData,
      price: Number(formData.price),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          Add New Addon
        </h2>

        {/* Name */}
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-1 block">Addon Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="Water Can Stand"
          />
        </div>

        {/* Price */}
        <div className="mb-4">
          <label className="text-sm text-gray-600 mb-1 block">Price</label>
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
            placeholder="499"
          />
        </div>

        {/* One time */}
        <div className="flex items-center gap-2 mb-6">
          <input
            type="checkbox"
            name="one_time"
            checked={formData.one_time}
            onChange={handleChange}
          />
          <span className="text-sm text-gray-700">One Time Addon</span>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Add Addon
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateAddons;
