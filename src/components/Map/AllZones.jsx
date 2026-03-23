import React, { useEffect, useState } from "react";
import { fetchAllZones } from "../../api/ZoneApi";
import { fetchZoneById } from "../../api/ZoneApi";
import ZoneViewModal from "./ZoneViewModal";

const AllZones = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState(null);

  useEffect(() => {
    loadZones();
  }, []);
  const handleView = async (id) => {
  try {
    const data = await fetchZoneById(id);
    setSelectedZone(data);
  } catch (err) {
    console.error("Error fetching zone", err);
  }
};

  const loadZones = async () => {
    try {
      const res = await fetchAllZones();
      setZones(res.results || res);
    } catch (err) {
      console.error("Error fetching zones", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center mt-20 text-gray-500">
        Loading zones...
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">
          All Zones
        </h2>
        <p className="text-sm text-gray-400">
          Manage and view all created zones
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <table className="w-full text-sm">
          {/* Header */}
          <thead>
            <tr className="text-gray-400 text-xs uppercase">
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Zone Name</th>
              <th className="px-4 py-3 text-left">Points</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="space-y-2">
            {zones.length > 0 ? (
              zones.map((zone, index) => (
                <tr
                  key={zone.id}
                  className="bg-gray-50 hover:bg-gray-100 transition rounded-xl"
                >
                  <td className="px-4 py-3">
                    {index + 1}
                  </td>

                  <td className="px-4 py-3 font-medium text-gray-800">
                    {zone.name}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {zone.coordinates.length} points
                  </td>

                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {new Date(zone.created_at).toLocaleString()}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                     <button
  onClick={() => handleView(zone.id)}
  className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
>
  View
</button>

                      <button className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-400"
                >
                  No zones found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {selectedZone && (
  <ZoneViewModal
    zone={selectedZone}
    onClose={() => setSelectedZone(null)}
  />
)}
    </div>
  );
};

export default AllZones;