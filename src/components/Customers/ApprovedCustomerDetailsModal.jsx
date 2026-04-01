import React from "react";

export default function ApprovedCustomerDetailsModal({
  customer,
  onClose,
}) {
  if (!customer) return null;

  // ✅ Map API data properly
  const id = customer.user_id || "N/A";
  const name = customer.name || "N/A";
  const phone = customer.phone_number || "N/A";
  const address = customer.address || "N/A";

  const lat = customer.latitude;
  const lng = customer.longitude;

  const status = customer.status || "N/A";
  const zone = customer.assigned_zone_name || "Not Assigned";

  const joinedDate = customer.date_joined
    ? new Date(customer.date_joined).toLocaleDateString()
    : "N/A";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">

      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-gray-100 rounded-2xl shadow-2xl p-6">

        {/* HEADER */}
        <h1 className="text-xl font-semibold text-center text-blue-600 mb-4">
          Customer Details - {name}
        </h1>

        <button
          onClick={onClose}
          className="mb-4 px-4 py-2 text-sm rounded-lg border hover:bg-gray-100"
        >
          ← Close
        </button>

        {/* MAP */}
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
                address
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
                  address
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

        {/* DETAILS */}
        <div className="bg-white rounded-2xl shadow p-6 space-y-6">

          {/* CUSTOMER */}
          <Section title="Customer Details">
            <Detail label="Customer Name" value={name} />
            <Detail label="Customer ID" value={`#${id}`} />
            <Detail label="Phone Number" value={phone} />
            <Detail label="Status" value={status} />
          </Section>

          {/* LOCATION */}
          <Section title="Location Details">
            <Detail label="Address" value={address} />
            <Detail
              label="Coordinates"
              value={lat && lng ? `${lat}, ${lng}` : "Not available"}
            />
            <Detail label="Zone" value={zone} />
          </Section>

          {/* EXTRA */}
          <Section title="Additional Info">
            <Detail
              label="Phone Verified"
              value={customer.is_phone_verified ? "Yes" : "No"}
            />
            <Detail
              label="Active Status"
              value={customer.is_active ? "Active" : "Inactive"}
            />
            <Detail label="Joined On" value={joinedDate} />
          </Section>

          {/* QR */}
          {customer.qr_image && (
            <div className="text-center">
              <h3 className="text-sm font-semibold text-gray-500 mb-3">
                Customer QR
              </h3>
              <img
                src={customer.qr_image}
                alt="QR"
                className="mx-auto w-32 h-32 object-contain border rounded-lg"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Components ---------- */

const Section = ({ title, children }) => (
  <div>
    <h2 className="text-sm font-semibold text-gray-500 mb-3">{title}</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {children}
    </div>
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