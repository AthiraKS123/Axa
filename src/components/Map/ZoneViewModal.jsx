import React from "react";
import {
  GoogleMap,
  Polygon,
  useJsApiLoader,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const ZoneViewModal = ({ zone, onClose }) => {
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyDDNfCA7XMRtecEX2gOXN9f7qjWGWcAUBY", // 🔥 replace this
  });

  if (!zone) return null;

  // ✅ Wait until Google Maps is loaded
  if (!isLoaded) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/50 text-white">
        Loading map...
      </div>
    );
  }

  const center = zone.coordinates[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl w-full max-w-2xl p-5 shadow-xl">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{zone.name}</h2>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* ✅ Map (safe now) */}
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={13}
        >
          <Polygon
            paths={zone.coordinates}
            options={{
              fillColor: "#3B82F6",
              fillOpacity: 0.3,
              strokeColor: "#2563EB",
              strokeWeight: 2,
            }}
          />
        </GoogleMap>

        {/* Footer */}
        <div className="mt-4 text-sm text-gray-500">
          Created: {new Date(zone.created_at).toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default ZoneViewModal;