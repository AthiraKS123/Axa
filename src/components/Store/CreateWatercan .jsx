import React, { useState } from "react";
import { createWatercan } from "../../api/WatercanApi";

const CreateWatercan = ({ onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    litres: "",
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (
      !formData.category ||
      !formData.name ||
      !formData.price ||
      !formData.litres
    ) {
      alert("All required fields must be filled");
      return;
    }

    try {
      const payload = new FormData();

      payload.append("category", formData.category);
      payload.append("name", formData.name);
      payload.append("description", formData.description);
      payload.append("price", formData.price);
      payload.append("litres", formData.litres);

      if (formData.image) {
        payload.append("image", formData.image);
      }

      const res = await createWatercan(payload);

      onSuccess(res); // refresh list
      onClose(); // close modal
    } catch (err) {
      console.error(err.response?.data);
      alert("Failed to create watercan");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold mb-4">
          Add Watercan
        </h2>

        {/* Category */}
        <input
          name="category"
          value={formData.category}
          onChange={handleChange}
          placeholder="Category ID"
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Name */}
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Litres */}
        <input
          name="litres"
          value={formData.litres}
          onChange={handleChange}
          placeholder="Litres"
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Price */}
        <input
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Description */}
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border p-2 mb-3 rounded"
        />

        {/* Image */}
        <input
          type="file"
          name="image"
          onChange={handleChange}
          className="mb-4"
        />

        {/* Buttons */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateWatercan;