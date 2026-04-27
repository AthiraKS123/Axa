import React, { useEffect, useRef, useState } from "react";
import {
  approveDriverLeave,
  rejectDriverLeave,
  fetchDriverLeaves,
  fetchApprovedLeaves,
  fetchRejectedLeaves,
} from "../../api/ReportsApi";

import { fetchAllDrivers } from "../../api/DriversApi";

export default function LeaveManagement() {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const [showModal, setShowModal] = useState(false);
  const [selectedLeave, setSelectedLeave] = useState(null);
  const [drivers, setDrivers] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState("");

  const requestRef = useRef(0);

  useEffect(() => {
    fetchLeaves();
  }, [filter]);

  const fetchLeaves = async () => {
    const requestId = ++requestRef.current;
    setLoading(true);

    try {
      let data;

      if (filter === "approved") {
        data = await fetchApprovedLeaves();
      } else if (filter === "rejected") {
        data = await fetchRejectedLeaves();
      } else {
        data = await fetchDriverLeaves();
      }

      if (requestId === requestRef.current) {
        setLeaves(data.results || []);
      }
    } catch (error) {
      console.error(error);
    } finally {
      if (requestId === requestRef.current) {
        setLoading(false);
      }
    }
  };

  // ✅ Open modal & fetch drivers
  const openApproveModal = async (leave) => {
    setSelectedLeave(leave);
    setShowModal(true);

    try {
      const res = await fetchAllDrivers();
      setDrivers(res.results || []);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ FINAL APPROVE (Correct payload)
  const confirmApprove = async () => {
    if (!selectedDriver) {
      alert("Please select a replacement driver");
      return;
    }

    try {
      await approveDriverLeave(selectedLeave.id, {
        status: "approved",
        replacement_driver_id: Number(selectedDriver),
      });

      // ✅ Update UI instantly
      setLeaves((prev) =>
        prev.map((l) =>
          l.id === selectedLeave.id
            ? { ...l, status: "approved" }
            : l
        )
      );

      setShowModal(false);
      setSelectedDriver("");
      setSelectedLeave(null);
    } catch (error) {
      console.error(
        "Approve failed:",
        error.response?.data || error
      );
    }
  };

  const handleReject = async (id) => {
    try {
      await rejectDriverLeave(id);

      setLeaves((prev) =>
        prev.map((l) =>
          l.id === id ? { ...l, status: "rejected" } : l
        )
      );
    } catch (error) {
      console.error("Reject failed:", error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Leave Management
        </h1>
        <p className="text-sm text-gray-500">
          Manage and monitor driver leave requests
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {["all", "approved", "rejected"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1 rounded-lg text-sm capitalize ${
              filter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="text-center p-10 text-gray-500">
            Loading...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-gray-500 text-left">
                  <th className="px-4 py-2">Driver</th>
                  <th className="px-4 py-2">From</th>
                  <th className="px-4 py-2">To</th>
                  <th className="px-4 py-2">Reason</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {leaves.length > 0 ? (
                  leaves.map((leave) => (
                    <tr key={leave.id} className="border-t">
                      <td className="px-4 py-2 font-medium">
                        {leave.driver_name}
                      </td>

                      <td className="px-4 py-2">
                        {new Date(
                          leave.start_date
                        ).toLocaleDateString()}
                      </td>

                      <td className="px-4 py-2">
                        {new Date(
                          leave.end_date
                        ).toLocaleDateString()}
                      </td>

                      <td className="px-4 py-2">
                        {leave.reason}
                      </td>

                      <td className="px-4 py-2 capitalize">
                        {leave.status}
                      </td>

                      <td className="px-4 py-2 space-x-2">
                        {filter === "all" &&
                          leave.status === "pending" && (
                            <>
                              <button
                                onClick={() =>
                                  openApproveModal(leave)
                                }
                                className="bg-green-600 text-white px-3 py-1 rounded text-xs"
                              >
                                Approve
                              </button>

                              <button
                                onClick={() =>
                                  handleReject(leave.id)
                                }
                                className="bg-red-600 text-white px-3 py-1 rounded text-xs"
                              >
                                Reject
                              </button>
                            </>
                          )}

                        {leave.status === "approved" && (
                          <span className="text-green-600 text-xs">
                            Approved
                          </span>
                        )}

                        {leave.status === "rejected" && (
                          <span className="text-red-600 text-xs">
                            Rejected
                          </span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="6"
                      className="text-center p-6 text-gray-400"
                    >
                      No leave records found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ✅ MODAL */}
      {showModal && (
<div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50">          <div className="bg-white p-6 rounded-xl w-96 space-y-4">
            <h2 className="text-lg font-semibold">
              Select Replacement Driver
            </h2>

            <select
              className="w-full border p-2 rounded"
              value={selectedDriver}
              onChange={(e) =>
                setSelectedDriver(e.target.value)
              }
            >
              <option value="">Select Driver</option>

              {drivers.map((d) => (
                <option
  key={d.id}
  value={d.id}
  disabled={d.id === selectedLeave?.driver}
>
  {d.driver_name}
  {d.id === selectedLeave?.driver ? " (On Leave)" : ""}
</option>
              ))}
            </select>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowModal(false)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                Cancel
              </button>

              <button
                onClick={confirmApprove}
                className="px-3 py-1 bg-green-600 text-white rounded"
              >
                Confirm & Approve
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}