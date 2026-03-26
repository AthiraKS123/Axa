// import React, { useState } from "react";
// import { createAddon,updateAddon } from "../../api/AddonsApi";


// const CreateAddons = ({ onClose, onSuccess }) => {
//   const [formData, setFormData] = useState({
//     category: "",
//     name: "",
//     description: "",
//     price: "",
//     one_time: true,
//     image: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, type, checked, files } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]:
//         type === "checkbox"
//           ? checked
//           : type === "file"
//           ? files[0]
//           : value,
//     }));
//   };

//   // const handleSubmit = async () => {
//   //   if (
//   //     !formData.name ||
//   //     !formData.price ||
//   //     !formData.category ||
//   //     !formData.description
//   //   ) {
//   //     alert("All fields are required");
//   //     return;
//   //   }

//   //   try {
//   //     const payload = {
//   //       ...formData,
//   //       category: Number(formData.category), // ✅ number
//   //       price: Number(formData.price).toFixed(2), // ✅ "450.00"
//   //     };

//   //     console.log("FINAL PAYLOAD:", payload);

//   //     const response = await createAddon(payload);

//   //     onSuccess(response);
//   //     onClose();
//   //   } catch (err) {
//   //     console.error("FULL ERROR:", err);
//   //     console.log("BACKEND ERROR:", err.response?.data);
//   //     alert(JSON.stringify(err.response?.data)); // ✅ shows exact issue
//   //   }
//   // };



//   const handleSubmit = async (e) => {
//   e.preventDefault();

//   try {
//     let response;

//     if (editData) {
//       // ✅ EDIT MODE
//       response = await updateAddon(editData.id, formDataState);
//     } else {
//       // ✅ CREATE MODE
//       response = await createAddon(formDataState);
//     }

//     onSuccess(response);
//   } catch (err) {
//     console.error(err);
//     alert("Failed to save addon");
//   }
// };
//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center">
//       <div
//         className="absolute inset-0 bg-black/30 backdrop-blur-sm"
//         onClick={onClose}
//       />

//       <div className="relative bg-white rounded-3xl w-full max-w-md p-6 shadow-xl">
//         <h2 className="text-lg font-semibold text-gray-800 mb-4">
//           Add New Addon
//         </h2>

//         {/* Category */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Category ID</label>
//           <input
//             name="category"
//             value={formData.category}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//             placeholder="Enter valid category id"
//           />
//         </div>

//         {/* Name */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Addon Name</label>
//           <input
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Description */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Description</label>
//           <input
//             name="description"
//             value={formData.description}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Price */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Price</label>
//           <input
//             name="price"
//             type="number"
//             value={formData.price}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Image */}
//         <div className="mb-4">
//           <label className="text-sm text-gray-600">Image</label>
//           <input
//             type="file"
//             name="image"
//             onChange={handleChange}
//             className="w-full"
//           />
//         </div>

//         {/* One time */}
//         <div className="flex items-center gap-2 mb-6">
//           <input
//             type="checkbox"
//             name="one_time"
//             checked={formData.one_time}
//             onChange={handleChange}
//           />
//           <span className="text-sm text-gray-700">One Time Addon</span>
//         </div>

//         {/* Actions */}
//         <div className="flex justify-end gap-3">
//           <button
//             onClick={onClose}
//             className="px-4 py-2 rounded-lg border"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={handleSubmit}
//             className="px-5 py-2 rounded-lg bg-blue-600 text-white"
//           >
//             Add Addon
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CreateAddons;



import React, { useEffect, useState } from "react";
import { createAddon, updateAddon } from "../../api/AddonsApi";
import { fetchAllCategories } from "../../api/CategoryApi";

const CreateAddons = ({ onClose, onSuccess, editData }) => {
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    one_time: true,
    image: null,
  });

  const [categories, setCategories] = useState([]);

  // ✅ FETCH CATEGORIES
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchAllCategories();

        const normalized = Array.isArray(data)
          ? data
          : data?.results || [];

        setCategories(normalized);
      } catch (err) {
        console.error("Failed to load categories");
      }
    };

    loadCategories();
  }, []);

  // ✅ PREFILL EDIT DATA
  useEffect(() => {
    if (editData) {
      setFormData({
        category: editData.category || "",
        name: editData.name || "",
        description: editData.description || "",
        price: editData.price || "",
        one_time: editData.one_time ?? true,
        image: editData.image || null,
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value,
    }));
  };

  // ✅ SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.price ||
      !formData.category ||
      !formData.description
    ) {
      alert("All fields are required");
      return;
    }

    try {
      const payload = {
        ...formData,
        category: Number(formData.category),
        price: Number(formData.price).toFixed(2),
      };

      let response;

      if (editData) {
        response = await updateAddon(editData.id, payload);
      } else {
        response = await createAddon(payload);
      }

      onSuccess(response);
      onClose();
    } catch (err) {
      console.error(err);
      alert("Failed to save addon");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-3xl w-full max-w-md p-6 shadow-xl">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {editData ? "Edit Addon" : "Add New Addon"}
        </h2>

        {/* ✅ CATEGORY DROPDOWN */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* NAME */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Addon Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        {/* DESCRIPTION */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Description</label>
          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        {/* PRICE */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Price</label>
          <input
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            className="w-full border rounded-lg px-4 py-2"
          />
        </div>

        {/* IMAGE */}
        <div className="mb-4">
          <label className="text-sm text-gray-600">Image</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            className="w-full"
          />
        </div>

        {/* ONE TIME */}
        <div className="flex items-center gap-2 mb-6">
          <input
            type="checkbox"
            name="one_time"
            checked={formData.one_time}
            onChange={handleChange}
          />
          <span className="text-sm text-gray-700">
            One Time Addon
          </span>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 border rounded-lg">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg"
          >
            {editData ? "Update" : "Add Addon"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateAddons;