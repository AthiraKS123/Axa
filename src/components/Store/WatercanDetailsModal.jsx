import React, { useEffect, useState } from "react";
import { fetchWatercanById } from "../../api/WatercanApi";
import { X } from "lucide-react";

const WatercanDetailsModal = ({ id, onClose }) => {
  const [data, setData] = useState(null);

  const getDetails = async () => {
    try {
      const res = await fetchWatercanById(id);
      setData(res);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (id) getDetails();
  }, [id]);

  // ✅ Skeleton Loader (Premium UX)
  if (!data) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
        <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-xl">
          <div className="animate-pulse space-y-4">
            <div className="h-5 w-40 bg-gray-200 rounded"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
              <div className="h-10 bg-gray-200 rounded"></div>
            </div>
            <div className="h-40 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-xl rounded-3xl bg-white/90 backdrop-blur-xl shadow-2xl border border-white/30 p-6 animate-[scaleIn_0.2s_ease]">

        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              {data.name}
            </h2>
            <p className="text-xs text-gray-400">
              Watercan Details Overview
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <X size={18} />
          </button>
        </div>

        {/* Image with badge */}
        <div className="relative mb-5">
          {data.image ? (
            <div className="w-full h-44 rounded-2xl overflow-hidden group">
              <img
                src={data.image}
                alt={data.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute top-2 right-2 bg-white/80 text-xs px-2 py-1 rounded-full shadow">
                {data.litres} L
              </span>
            </div>
          ) : (
            <div className="h-44 flex items-center justify-center bg-gray-100 rounded-2xl text-gray-400">
              No Image Available
            </div>
          )}
        </div>

        {/* Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <Detail label="Category" value={data.category_name || "—"} />
          <Detail label="Status" value={data.is_active ? "Active" : "Inactive"} highlight={data.is_active} />
          <Detail label="Price" value={`₹ ${data.price}`} highlight />
          <Detail label="Capacity" value={`${data.litres} Litres`} />
          <Detail label="GST" value={`₹ ${data.gst || "0"}`} />
          <Detail label="Delivery Charge" value={`₹ ${data.delivery_charge || "0"}`} />
          <Detail label="Delivery GST" value={`₹ ${data.delivery_gst || "0"}`} />
          <Detail label="Driver Commission" value={`₹ ${data.driver_commission || "0"}`} />
          <Detail
            label="Description"
            value={data.description || "—"}
            full
          />
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200 transition"
          >
            Close
          </button>
        </div>
      </div>

      {/* Animation Keyframe */}
      <style>
        {`
          @keyframes scaleIn {
            from {
              opacity: 0;
              transform: scale(0.95);
            }
            to {
              opacity: 1;
              transform: scale(1);
            }
          }
        `}
      </style>
    </div>
  );
};

export default WatercanDetailsModal;

/* 🔥 Detail Component */
const Detail = ({ label, value, full, highlight }) => (
  <div className={full ? "col-span-2" : ""}>
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <div
      className={`px-3 py-2 rounded-xl text-sm font-medium ${
        highlight
          ? "bg-blue-50 text-blue-700"
          : "bg-gray-50 text-gray-800"
      }`}
    >
      {value}
    </div>
  </div>
);