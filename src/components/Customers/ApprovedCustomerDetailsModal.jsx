import React from "react";

export default function ApprovedCustomerDetailsModal({ customer, onClose }) {
  if (!customer) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">
            Customer Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-3 text-sm text-gray-700">
          <Detail label="Customer ID" value={`#${customer.id}`} />
          <Detail
            label="Name"
            value={`${customer.first_name} ${customer.last_name || ""}`}
          />
          <Detail label="Phone Number" value={customer.phone_number} />
          <Detail label="Address" value={customer.address} />
          <Detail label="Latitude" value={customer.latitude} />
          <Detail label="Longitude" value={customer.longitude} />
          <Detail
            label="Phone Verified"
            value={customer.is_phone_verified ? "Yes" : "No"}
            valueClass={
              customer.is_phone_verified
                ? "text-green-600 font-semibold"
                : "text-red-600 font-semibold"
            }
          />

          {/* QR Image */}
          {customer.qr_image && (
            <div className="pt-4 text-center">
              <img
                src={customer.qr_image}
                alt="Customer QR"
                className="mx-auto w-40 h-40 object-contain border rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const Detail = ({ label, value, valueClass = "" }) => (
  <div className="flex justify-between gap-4">
    <span className="text-gray-500">{label}</span>
    <span className={`font-medium text-right ${valueClass}`}>{value}</span>
  </div>
);
