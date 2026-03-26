import React from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
} from "@react-google-maps/api";

const mapContainerStyle = {
  width: "100%",
  height: "200px",
};

export default function ApprovedCustomerDetailsModal({
  customer,
  onClose,
}) {
  if (!customer) return null;

  const center = {
    lat: parseFloat(customer.latitude) || 0,
    lng: parseFloat(customer.longitude) || 0,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 bg-gray-50">
          <h2 className="text-lg font-semibold text-gray-800">
            Customer Details
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Map */}
        {customer.latitude && customer.longitude && (
          <div className="w-full">
            <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
              <GoogleMap
                mapContainerStyle={mapContainerStyle}
                center={center}
                zoom={15}
              >
                <Marker position={center} />
              </GoogleMap>
            </LoadScript>
          </div>
        )}

        {/* Body */}
        <div className="p-6 grid grid-cols-2 gap-4 text-sm">
          <Detail label="Customer ID" value={`#${customer.id}`} />
          <Detail
            label="Phone Verified"
            value={customer.is_phone_verified ? "Yes" : "No"}
            valueClass={
              customer.is_phone_verified
                ? "text-green-600"
                : "text-red-600"
            }
          />

          <Detail
            label="Name"
            value={`${customer.first_name} ${customer.last_name || ""}`}
          />
          <Detail label="Phone" value={customer.phone_number} />

          <div className="col-span-2">
            <Detail label="Address" value={customer.address} />
          </div>

          <Detail label="Latitude" value={customer.latitude} />
          <Detail label="Longitude" value={customer.longitude} />
        </div>

        {/* QR */}
        {customer.qr_image && (
          <div className="px-6 pb-4 text-center">
            <img
              src={customer.qr_image}
              alt="QR"
              className="mx-auto w-32 h-32 object-contain border rounded-lg"
            />
          </div>
        )}

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-sm rounded-lg border hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

const Detail = ({ label, value, valueClass = "" }) => (
  <div className="flex flex-col">
    <span className="text-xs text-gray-400">{label}</span>
    <span className={`font-medium text-gray-800 ${valueClass}`}>
      {value || "N/A"}
    </span>
  </div>
);