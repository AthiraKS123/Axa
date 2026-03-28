import React, { useEffect, useState } from "react";
import { createWatercan ,updateWatercan } from "../../api/WatercanApi";
import { fetchAllCategories } from "../../api/CategoryApi";
import Swal from "sweetalert2";
import { X, Upload } from "lucide-react";

const CreateWatercan = ({ onClose, onSuccess,editData  }) => {
  const [formData, setFormData] = useState({
    category: "",
    name: "",
    description: "",
    price: "",
    litres: "",
    gst: "",
    delivery_charge: "",
    delivery_gst: "",
    driver_commission: "",
    is_active: true,
    image: null,
  });

  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [existingImage, setExistingImage] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  

  useEffect(() => {
  if (editData) {
    setFormData({
      category: editData.category || "",
      name: editData.name || "",
      description: editData.description || "",
      price: editData.price || "",
      litres: editData.litres || "",
      gst: editData.gst || "",
      delivery_charge: editData.delivery_charge || "",
      delivery_gst: editData.delivery_gst || "",
      driver_commission: editData.driver_commission || "",
      is_active: editData.is_active ?? true,
      image: null,
    });

    setExistingImage(editData.image); // ✅ store old image
  }
}, [editData]);
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetchAllCategories();
        setCategories(res.results || res);
      } catch (err) {
        console.error("Failed to load categories");
      } finally {
        setLoadingCategories(false);
      }
    };
    loadCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   if (
  //     !formData.category ||
  //     !formData.name ||
  //     !formData.price ||
  //     !formData.litres
  //   ) {
  //     Swal.fire("Missing Fields", "Please fill all required fields", "warning");
  //     return;
  //   }

  //   try {
  //     setSubmitting(true);

  //     const payload = new FormData();
  //     Object.keys(formData).forEach((key) => {
  //       if (formData[key]) payload.append(key, formData[key]);
  //     });

  //     const res = await createWatercan(payload);

  //     Swal.fire({
  //       icon: "success",
  //       title: "Created",
  //       text: "Watercan created successfully",
  //       timer: 1500,
  //       showConfirmButton: false,
  //     });

  //     onSuccess(res);
  //     onClose();
  //   } catch (err) {
  //     console.error(err.response?.data);
  //     Swal.fire("Error", "Failed to create watercan", "error");
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };


  const handleSubmit = async (e) => {
  e.preventDefault();

  if (
    !formData.category ||
    !formData.name ||
    !formData.price ||
    !formData.litres
  ) {
    Swal.fire("Missing Fields", "Please fill all required fields", "warning");
    return;
  }

  try {
    setSubmitting(true);

    const payload = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key]) payload.append(key, formData[key]);
    });

    if (editData) {
      // ✅ UPDATE API
      await updateWatercan(editData.id, payload);

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: "Watercan updated successfully",
        timer: 1500,
        showConfirmButton: false,
      });
    } else {
      // ✅ CREATE API
      await createWatercan(payload);

      Swal.fire({
        icon: "success",
        title: "Created",
        text: "Watercan created successfully",
        timer: 1500,
        showConfirmButton: false,
      });
    }

    onSuccess();
    onClose();

  } catch (err) {
    console.error(err.response?.data);
    Swal.fire("Error", "Something went wrong", "error");
  } finally {
    setSubmitting(false);
  }
};
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
<div className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-6 border border-white/30">
        {/* Header */}
        <div className="flex justify-between items-center mb-5">
          <div>
           <h2 className="text-xl font-semibold text-gray-800">
  {editData ? "Edit Watercan" : "Add Watercan"}
</h2>
            <p className="text-xs text-gray-400">
              Fill details to create a new product
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Category */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="">
                {loadingCategories ? "Loading..." : "Select Category"}
              </option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          {/* Name */}
          <Input label="Name" name="name" value={formData.name} onChange={handleChange} />

          {/* Grid */}
          <div className="grid grid-cols-2 gap-3">
            <Input label="Litres" name="litres" value={formData.litres} onChange={handleChange} />
            <Input label="Price (₹)" name="price" value={formData.price} onChange={handleChange} />
          </div>

          {/* GST & Charges */}
          <div className="grid grid-cols-2 gap-3">
            <Input label="GST (₹)" name="gst" value={formData.gst} onChange={handleChange} />
            <Input label="Delivery Charge (₹)" name="delivery_charge" value={formData.delivery_charge} onChange={handleChange} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Delivery GST (₹)" name="delivery_gst" value={formData.delivery_gst} onChange={handleChange} />
            <Input label="Driver Commission (₹)" name="driver_commission" value={formData.driver_commission} onChange={handleChange} />
          </div>

          {/* Active Status */}
          <div className="flex items-center justify-between px-3 py-3 bg-gray-50 rounded-lg">
            <label className="text-sm text-gray-600 font-medium">Active Status</label>
            <button
              type="button"
              onClick={() =>
                setFormData((prev) => ({ ...prev, is_active: !prev.is_active }))
              }
              className={`relative w-11 h-6 rounded-full transition-colors ${
                formData.is_active ? "bg-green-500" : "bg-gray-300"
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  formData.is_active ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Description */}
          <div>
            <label className="text-xs text-gray-500 mb-1 block">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={2}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              placeholder="Enter description..."
            />
          </div>

          {/* Image Upload */}
         {/* Image Upload */}
<div>
  <label className="text-xs text-gray-500 mb-1 block">
    Upload Image
  </label>

  {/* Existing Image (EDIT MODE) */}
  {editData && existingImage && !formData.image && (
    <div className="mb-3 flex items-center gap-3">
      <img
        src={existingImage}
        alt="existing"
        className="w-16 h-16 rounded-lg object-cover border"
      />

      <button
        type="button"
onClick={() => setPreviewOpen(true)}        className="text-xs text-blue-600 hover:underline"
      >
        View
      </button>
    </div>
  )}

  {/* Upload Box */}
  <label className="flex items-center justify-center gap-2 border-2 border-dashed rounded-xl p-4 cursor-pointer hover:bg-gray-50">
    <Upload size={16} />
    <span className="text-sm text-gray-500">
      {formData.image ? "Change Image" : "Click to upload image"}
    </span>

    <input
      type="file"
      name="image"
      onChange={handleChange}
      className="hidden"
    />
  </label>

  {/* New Image Preview */}
  {formData.image && (
    <div className="mt-3 flex justify-center">
      <div className="relative w-28 h-28 rounded-xl overflow-hidden border">
        <img
          src={URL.createObjectURL(formData.image)}
          alt="preview"
          className="w-full h-full object-cover"
        />

        {/* Remove button */}
        <button
          type="button"
          onClick={() =>
            setFormData((prev) => ({ ...prev, image: null }))
          }
          className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-1"
        >
          <X size={12} />
        </button>
      </div>
    </div>
  )}
</div>

          {/* Buttons */}
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200"
            >
              Cancel
            </button>
<button
  type="submit"
  disabled={submitting || loadingCategories}
  className="px-5 py-2 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 flex items-center gap-2"
>
  {submitting && (
    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
  )}
  {editData ? "Update" : "Create"}
</button>
          </div>
        </form>
      </div>
      {previewOpen && (
  <div className="fixed inset-0 z-[60] flex items-center justify-center">
    {/* Dark overlay */}
    <div
      className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      onClick={() => setPreviewOpen(false)}
    />

    {/* Image container */}
    <div className="relative z-10 max-w-3xl w-full px-4">
      <div className="bg-white rounded-2xl p-4 shadow-xl">

        {/* Close button */}
        <div className="flex justify-end mb-2">
          <button
            onClick={() => setPreviewOpen(false)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        {/* Image */}
        <img
          src={existingImage}
          alt="preview"
          className="w-full max-h-[70vh] object-contain rounded-lg"
        />
      </div>
    </div>
  </div>
)}
    </div>
  );
};

export default CreateWatercan;

/* 🔹 Reusable Input */
const Input = ({ label, ...props }) => (
  <div>
    <label className="text-xs text-gray-500 mb-1 block">
      {label}
    </label>
    <input
      {...props}
      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
    />
  </div>
);