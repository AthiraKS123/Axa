

import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  LoadScript,
  Marker,
  Polygon,
} from "@react-google-maps/api";
import Swal from "sweetalert2";
import {
  createZone,
  fetchAllZones,
} from "../../api/ZoneApi";

const containerStyle = {
  width: "100%",
  height: "500px",
};

const center = { lat: 9.9312, lng: 76.2673 };

const areaColors = ["#FF0000", "#00FF00", "#0000FF", "#FFA500"];

const Map = () => {
  // 🟢 Current drawing
  const [areas, setAreas] = useState([
    { markers: [], color: areaColors[0] },
  ]);

  // 🔵 Saved zones (from backend)
  const [savedZones, setSavedZones] = useState([]);

  const [zoneName, setZoneName] = useState("");

  // ✅ Load zones from backend
useEffect(() => {
  const loadZones = async () => {
    try {
      const res = await fetchAllZones();

      console.log("ZONES API RESPONSE:", res);

      const zones = res.results; // ✅ THIS IS THE FIX

      const formatted = zones.map((zone, i) => ({
        markers: zone.coordinates, // already correct format ✅
        color: areaColors[i % areaColors.length],
        name: zone.name,
      }));

      setSavedZones(formatted);
    } catch (err) {
      console.error("Fetch Zones Error:", err);
    }
  };

  loadZones();
}, []);


  // 📍 Add marker
  // const handleMapClick = (event) => {
  //   const lat = event.latLng.lat();
  //   const lng = event.latLng.lng();

  //   setAreas((prev) => {
  //     const current = prev[0];

  //     return [
  //       {
  //         ...current,
  //         markers: [...current.markers, { lat, lng }],
  //       },
  //     ];
  //   });
  // };

  const handleMapClick = (event) => {
  const lat = event.latLng.lat();
  const lng = event.latLng.lng();

  setAreas((prev) => {
    const current = prev[0];

    // 🚫 Limit to 4 points
    if (current.markers.length >= 4) {
      Swal.fire("You can only select 4 points");
      return prev;
    }

    return [
      {
        ...current,
        markers: [...current.markers, { lat, lng }],
      },
    ];
  });
};

  // 💾 Save zone
  const handleSaveZone = async () => {
    const lastArea = areas[areas.length - 1];

    if (!zoneName) {
      Swal.fire("Enter Zone Name");
      return;
    }

   if (lastArea.markers.length !== 4) {
  Swal.fire("You must select exactly 4 points");
  return;
}

    try {
      const payload = {
        name: zoneName,
        coordinates: lastArea.markers,
      };

      console.log("Payload:", payload);

      await createZone(payload);

      // ✅ Add to saved zones immediately (no refresh needed)
      setSavedZones((prev) => [
        ...prev,
        {
          markers: lastArea.markers,
          color: areaColors[prev.length % areaColors.length],
          name: zoneName,
        },
      ]);

      Swal.fire({
        icon: "success",
        title: "Zone Created",
        timer: 1500,
        showConfirmButton: false,
      });

      // 🔄 Reset drawing only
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
  onClick={areas[0].markers.length < 4 ? handleMapClick : null}
>
            {/* 🔵 Saved Zones */}
            {savedZones.map((area, i) => (
              <Polygon
                key={`saved-${i}`}
                paths={area.markers}
                options={{
                  fillColor: area.color,
                  fillOpacity: 0.3,
                  strokeColor: area.color,
                  strokeWeight: 2,
                }}
              />
            ))}

            {/* 🟢 Current Drawing */}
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