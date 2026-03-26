import React, { useEffect, useState } from "react";
import { fetchAllZones, fetchZoneById, deleteZone } from "../../api/ZoneApi";
import ZoneViewModal from "./ZoneViewModal";
import ZoneEditModal from "./ZoneEditModal";
import Swal from "sweetalert2";

const AllZones = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState(null);

  // 🔥 Pagination state
  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [count, setCount] = useState(0);
  const [editZone, setEditZone] = useState(null);

  useEffect(() => {
    loadZones(page);
  }, [page]);

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This zone will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!confirm.isConfirmed) return;

    try {
      await deleteZone(id);

      Swal.fire("Deleted!", "Zone has been removed.", "success");

      // 🔥 Refresh list
      // loadZones(page);
          setZones((prev) => prev.filter((z) => z.id !== id));

    } catch (err) {
      console.error("Delete failed", err);
      Swal.fire("Error", "Failed to delete zone", "error");
    }
  };

  const handleView = async (id) => {
    try {
      const data = await fetchZoneById(id);
      setSelectedZone(data);
    } catch (err) {
      console.error("Error fetching zone", err);
    }
  };

  const loadZones = async (pageNumber) => {
    try {
      setLoading(true);

      const res = await fetchAllZones(pageNumber);

      setZones(res.results);
      setNext(res.next);
      setPrevious(res.previous);
      setCount(res.count);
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
        <h2 className="text-2xl font-semibold text-gray-800">All Zones</h2>
        <p className="text-sm text-gray-400">
          Manage and view all created zones
        </p>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 text-xs uppercase">
              <th className="px-4 py-3 text-left">#</th>
              <th className="px-4 py-3 text-left">Zone Name</th>
              <th className="px-4 py-3 text-left">Points</th>
              <th className="px-4 py-3 text-left">Created</th>
              <th className="px-4 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {zones.length > 0 ? (
              zones.map((zone, index) => (
                <tr
                  key={zone.id}
                  className="bg-gray-50 hover:bg-gray-100 transition"
                >
                  <td className="px-4 py-3">{(page - 1) * 10 + index + 1}</td>

                  <td className="px-4 py-3 font-medium text-gray-800">
                    {zone.name}
                  </td>

                  <td className="px-4 py-3 text-gray-600">
                    {zone.coordinates.length} points
                  </td>

                  <td className="px-4 py-3 text-gray-500 text-xs">
                    {new Date(zone.created_at).toLocaleString()}
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleView(zone.id)}
                        className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                      >
                        View
                      </button>

                      <button
                        onClick={() => setEditZone(zone)}
                        className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(zone.id)}
                        className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-400">
                  No zones found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* 🔥 Pagination Controls */}
        <div className="flex justify-between items-center mt-4">
          <button
            disabled={!previous}
            onClick={() => setPage((prev) => prev - 1)}
            className={`px-4 py-2 rounded-lg text-sm ${
              previous
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Previous
          </button>

          <span className="text-sm text-gray-500">
            Page {page} | Total: {count}
          </span>

          <button
            disabled={!next}
            onClick={() => setPage((prev) => prev + 1)}
            className={`px-4 py-2 rounded-lg text-sm ${
              next
                ? "bg-gray-200 hover:bg-gray-300"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
          >
            Next
          </button>
        </div>
      </div>

      {selectedZone && (
        <ZoneViewModal
          zone={selectedZone}
          onClose={() => setSelectedZone(null)}
        />
      )}
      {editZone && (
        <ZoneEditModal
          zone={editZone}
          onClose={() => setEditZone(null)}
          onSuccess={() => loadZones(page)}
        />
      )}
    </div>
  );
};

export default AllZones;
