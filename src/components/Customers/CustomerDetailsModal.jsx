

import { approveCustomer, rejectCustomer } from "../../api/CustomersApi";
import Swal from "sweetalert2";
import { fetchAllZones } from "../../api/ZoneApi";
import { useEffect, useState } from "react";

export default function CustomerDetailsPage({ customer, onClose }) {
  const [zones, setZones] = useState([]);
const [selectedZone, setSelectedZone] = useState("");

useEffect(() => {
  const loadZones = async () => {
    try {
      const res = await fetchAllZones();
      setZones(res.results || res); // handle pagination
    } catch (err) {
      console.error("Failed to fetch zones", err);
    }
  };

  loadZones();
}, []);
  if (!customer) return null;

  // ✅ Normalize Data (Fix undefined issues)
  const fullName =
    customer.name ||
    `${customer.first_name || ""} ${customer.last_name || ""}`.trim() ||
    "N/A";

  const customerId =
    customer.customer_id || customer.user_id || customer.id || "N/A";

  const phone = customer.phone_number || "N/A";
  const address = customer.address || "N/A";
  const lat = customer.latitude;
  const lng = customer.longitude;

  const status =
    customer.status || (customer.is_approved ? "approved" : "pending");

  const joinedDate = customer.date_joined
    ? new Date(customer.date_joined).toLocaleDateString()
    : "N/A";

const handleApprove = async () => {
  if (!selectedZone) {
    Swal.fire("Select Zone", "Please assign a zone before approving", "warning");
    return;
  }

  const result = await Swal.fire({
    title: "Approve Customer?",
    text: "Zone will be assigned to this customer.",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#22c55e",
    confirmButtonText: "Yes, Approve",
  });

  if (result.isConfirmed) {
    try {
      await approveCustomer(customerId, true, selectedZone);

      Swal.fire({
        title: "Approved!",
        text: "Customer approved with zone assigned.",
        icon: "success",
        timer: 1500,
        showConfirmButton: false,
      });

      onClose();
    } catch {
      Swal.fire("Error", "Failed to approve customer", "error");
    }
  }
};

  // ✅ Reject
  const handleReject = async () => {
    const result = await Swal.fire({
      title: "Reject Customer?",
      text: "Are you sure you want to reject this customer?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#d1d5db",
      confirmButtonText: "Yes, Reject",
    });

    if (result.isConfirmed) {
      try {
        await rejectCustomer(customerId, "not eligible");

        Swal.fire({
          title: "Rejected!",
          text: "Customer rejected successfully.",
          icon: "success",
          timer: 1500,
          showConfirmButton: false,
        });

        onClose();
      } catch {
        Swal.fire("Error", "Failed to reject customer", "error");
      }
    }
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <h1 className="text-xl font-semibold text-center text-blue-600 mb-4">
        Customer Details - {fullName}
      </h1>

      <button
        onClick={onClose}
        className="mb-4 px-4 py-2 text-sm rounded-lg border border-gray-300 hover:bg-gray-100"
      >
        ← Back to Pending Customers
      </button>

      {/* Map Section */}
      <div className="bg-white rounded-2xl shadow mb-6 overflow-hidden">
        {lat && lng ? (
          <iframe
            title="map"
            className="w-full h-64"
            src={`https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`}
          />
        ) : address !== "N/A" ? (
          <iframe
            title="map"
            className="w-full h-64"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(
              address,
            )}&z=15&output=embed`}
          />
        ) : (
          <div className="h-64 flex items-center justify-center text-gray-400">
            Location not available
          </div>
        )}

        {/* Open in Maps */}
        {address !== "N/A" && (
          <div className="p-3 text-center">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                address,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-blue-600 hover:underline"
            >
              Open in Google Maps →
            </a>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-6">
        {/* Customer */}
        <Section title="Customer Details">
          <Detail label="Customer Name" value={fullName} />
          <Detail label="Customer ID" value={`#${customerId}`} />
          <Detail label="Phone Number" value={phone} />
          <Detail label="Status" value={status} />
        </Section>

        {/* Location */}
        <Section title="Location Details">
          <Detail label="Delivery Address" value={address} />
          <Detail
            label="Map Location"
            value={lat && lng ? `${lat}, ${lng}` : "Not available"}
          />
          <Detail label="Area" value={address} />
        </Section>

        {/* Extra Info */}
        <Section title="Additional Info">
          <Detail
            label="Approval"
            value={customer.is_approved ? "Approved" : "Pending"}
          />
          <Detail
            label="Active Status"
            value={customer.is_active ? "Active" : "Inactive"}
          />
          <Detail label="Joined On" value={joinedDate} />
        </Section>

<Section title="Assign Zone">
  <div className="col-span-3">
    <select
      value={selectedZone}
      onChange={(e) => setSelectedZone(e.target.value)}
      className="w-full px-3 py-2 border rounded-lg"
    >
      <option value="">Select Zone</option>
      {zones.map((zone) => (
        <option key={zone.id} value={zone.id}>
          {zone.name || `Zone ${zone.id}`}
        </option>
      ))}
    </select>
  </div>
</Section>
        {/* Actions */}
        <div className="text-center">
          <h3 className="text-sm font-semibold text-gray-500 mb-3">
            Approval Actions
          </h3>

          <div className="flex justify-center gap-4">
            <button
              onClick={handleApprove}
              className="px-8 py-2 rounded-full bg-green-500 text-white hover:bg-green-600"
            >
              Approve
            </button>

            <button
              onClick={handleReject}
              className="px-8 py-2 rounded-full bg-red-500 text-white hover:bg-red-600"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Reusable Components ---------- */

const Section = ({ title, children }) => (
  <div>
    <h2 className="text-sm font-semibold text-gray-500 mb-3">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">{children}</div>
  </div>
);

const Detail = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-400 mb-1">{label}</p>
    <p className="text-sm font-medium text-gray-800 bg-gray-50 px-3 py-2 rounded-lg">
      {value || "N/A"}
    </p>
  </div>
);
