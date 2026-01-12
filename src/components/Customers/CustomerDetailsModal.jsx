import React from "react";

export default function CustomerDetailsModal({ customer, onClose }) {
  if (!customer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal box */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h2 className="text-xl font-semibold text-gray-800">
            Customer Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold transition"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-sm text-gray-700">
          <Detail label="Customer ID" value={`#${customer.customer_id}`} />
          <Detail label="Phone Number" value={customer.phone_number} />
          <Detail label="Address" value={customer.address} />
          <Detail label="Latitude" value={customer.latitude ?? "N/A"} />
          <Detail label="Longitude" value={customer.longitude ?? "N/A"} />
          <Detail
            label="Phone Verified"
            value={customer.is_phone_verified ? "Yes" : "No"}
            valueClass={
              customer.is_phone_verified
                ? "text-green-600 font-semibold"
                : "text-red-600 font-semibold"
            }
          />

          <div className="flex justify-between items-center mt-2">
            <span className="text-gray-500 font-medium">Status</span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold
              text-orange-700 bg-orange-100">
              Pending
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 flex justify-end bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm font-medium rounded-lg border border-gray-300 
                       hover:bg-gray-100 transition shadow-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const Detail = ({ label, value, valueClass = "" }) => (
  <div className="flex justify-between gap-4 border-b border-gray-100 pb-2 last:border-0">
    <span className="text-gray-500 font-medium">{label}</span>
    <span className={`font-medium text-right ${valueClass}`}>{value}</span>
  </div>
);
