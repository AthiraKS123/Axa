import React, { useState } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Polygon,
} from "@react-google-maps/api";
import Swal from "sweetalert2";
import { createZone } from "../../api/ZoneApi";

const containerStyle = {
  width: "100%",
  height: "500px",
};

const center = { lat: 9.9312, lng: 76.2673 };

const areaColors = ["#FF0000", "#00FF00", "#0000FF", "#FFA500"];

const Map = () => {
  const [areas, setAreas] = useState([
    { markers: [], color: areaColors[0] },
  ]);

  const [zoneName, setZoneName] = useState("");

  // 📍 Add marker
const handleMapClick = (event) => {
  const lat = event.latLng.lat();
  const lng = event.latLng.lng();

  setAreas((prev) => {
    const current = prev[0];

    return [
      {
        ...current,
        markers: [...current.markers, { lat, lng }],
      },
    ];
  });
};

const handleSaveZone = async () => {
  const lastArea = areas[areas.length - 1];

  if (!zoneName) {
    Swal.fire("Enter Zone Name");
    return;
  }

  if (lastArea.markers.length < 3) {
    Swal.fire("Minimum 3 points required");
    return;
  }

  try {
    const payload = {
      name: zoneName,
      coordinates: lastArea.markers.map((m) => ({
        lat: m.lat,
        lng: m.lng,
      })),
    };

    console.log("Payload:", payload); // ✅ check

    await createZone(payload);

    Swal.fire({
      icon: "success",
      title: "Zone Created",
      timer: 1500,
      showConfirmButton: false,
    });

    // reset
    setZoneName("");
    setAreas([{ markers: [], color: areaColors[0] }]);
  } catch (err) {
    console.error("ERROR:", err.response?.data);
    Swal.fire(
      "Error",
      JSON.stringify(err.response?.data),
      "error"
    );
  }
};

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Map Zone Creator
        </h2>

        <div className="flex gap-2">
          <input
            placeholder="Zone name"
            value={zoneName}
            onChange={(e) => setZoneName(e.target.value)}
            className="px-3 py-2 border rounded-lg text-sm"
          />

          <button
            onClick={handleSaveZone}
            className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700"
          >
            Save Zone
          </button>
        </div>
      </div>

      {/* Map */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <LoadScript
          googleMapsApiKey="AIzaSyDDNfCA7XMRtecEX2gOXN9f7qjWGWcAUBY"
          libraries={["geometry"]}
        >
          <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={13}
            onClick={handleMapClick}
          >
            {areas.map((area, i) => (
              <React.Fragment key={i}>
                {area.markers.map((m, idx) => (
                  <Marker key={idx} position={m} />
                ))}

                {area.markers.length >= 3 && (
                  <Polygon
                    paths={area.markers}
                    options={{
                      fillColor: area.color,
                      fillOpacity: 0.3,
                      strokeColor: area.color,
                      strokeWeight: 2,
                    }}
                  />
                )}
              </React.Fragment>
            ))}
          </GoogleMap>
        </LoadScript>
      </div>
    </div>
  );
};

export default Map;