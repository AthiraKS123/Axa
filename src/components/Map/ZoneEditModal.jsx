import React, { useState, useRef } from "react";
import {
  GoogleMap,
  LoadScript,
  Polygon,
} from "@react-google-maps/api";
import { updateZone } from "../../api/ZoneApi";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const ZoneEditModal = ({ zone, onClose, onSuccess }) => {
  const [name, setName] = useState(zone.name);
  const [coordinates, setCoordinates] = useState(zone.coordinates);
  const [loading, setLoading] = useState(false);

  const polygonRef = useRef(null);

  // 🔥 Capture updated polygon points
  const onPolygonEdit = () => {
    const polygon = polygonRef.current;
    if (!polygon) return;

    const path = polygon.getPath();
    const newCoords = [];

    for (let i = 0; i < path.getLength(); i++) {
      const point = path.getAt(i);
      newCoords.push({
        lat: point.lat(),
        lng: point.lng(),
      });
    }

    setCoordinates(newCoords);
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      await updateZone(zone.id, {
        name,
        coordinates,
      });

      onSuccess();
      onClose();
    } catch (err) {
      console.error("Update failed", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
      <div className="bg-white rounded-2xl p-6 w-175">
        <h2 className="text-lg font-semibold mb-4">Edit Zone</h2>

        {/* Zone Name */}
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border p-2 rounded-lg mb-4"
        />

        {/* 🔥 Google Map */}
        <LoadScript googleMapsApiKey="AIzaSyDDNfCA7XMRtecEX2gOXN9f7qjWGWcAUBY">
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={coordinates[0]}
            zoom={13}
          >
            <Polygon
              path={coordinates}
              editable={true}
              draggable={true}
              onLoad={(polygon) => (polygonRef.current = polygon)}
              onMouseUp={onPolygonEdit}
              onDragEnd={onPolygonEdit}
            />
          </GoogleMap>
        </LoadScript>

        {/* Buttons */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            disabled={loading}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ZoneEditModal;