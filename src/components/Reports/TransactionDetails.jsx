import React from "react";
import { X, Phone, MapPin, User, CalendarDays, Printer } from "lucide-react";

const TransactionDetails = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-slate-700 via-slate-600 to-slate-700 px-8 py-7 text-white">
          {" "}
          <button
  onClick={onClose}
  className="absolute top-5 right-5 z-50 h-10 w-10 rounded-xl bg-white/10 border border-white/10 hover:bg-white/20 hover:border-white/20 flex items-center justify-center transition-all duration-200"
>
  <X size={17} className="text-white/80" />
</button>
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 relative">
            {" "}
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
                Transaction Receipt
              </p>

              <h1 className="text-4xl font-bold mt-3">₹{data.total_amount}</h1>

              <p className="text-slate-300 mt-2 text-sm">
                Transaction ID #{data.id}
              </p>
            </div>
<div className="ml-auto pr-20 pt-3 flex flex-col items-end gap-2">
    <div className="flex flex-wrap justify-end gap-2">
    <StatusBadge value={data.status} />
    <PaymentBadge value={data.payment_status} />
  </div>
</div>
          </div>
        </div>

        {/* Body */}
        <div className="p-8 space-y-8 bg-slate-50">
          {/* Customer + Delivery */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customer */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-5">
                Customer Details
              </h2>

              <div className="space-y-5">
                <Info
                  icon={<User size={16} />}
                  label="Customer Name"
                  value={data.user_name}
                />

                <Info
                  icon={<Phone size={16} />}
                  label="Phone Number"
                  value={data.phone_number}
                />

                <Info
                  icon={<MapPin size={16} />}
                  label="Address"
                  value={data.address}
                />
              </div>
            </div>

            {/* Delivery */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900 mb-5">
                Delivery Details
              </h2>

              <div className="space-y-5">
                <Info label="Driver" value={data.driver_name} />
                <Info label="Zone" value={data.zone_name} />
                <Info label="Booking Type" value={data.booking_type} />

                <Info
                  icon={<CalendarDays size={16} />}
                  label="Ordered At"
                  value={formatDate(data.created_at)}
                />
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100">
              <h2 className="text-lg font-semibold text-slate-900">
                Ordered Items
              </h2>
            </div>

            <div className="divide-y divide-slate-100">
              {data.items_summary?.map((item, idx) => (
                <div
                  key={idx}
                  className="px-6 py-5 flex items-center justify-between"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>

                    <p className="text-sm text-slate-500 mt-1">
                      Quantity : {item.quantity}
                    </p>
                  </div>

                  <div className="text-lg font-bold text-slate-900">
                    ₹{item.price}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Summary */}
          <div className="bg-gradient-to-br from-slate-700 via-slate-600 to-slate-700 rounded-3xl p-7 text-white">
            {" "}
            <div className="flex items-center justify-between py-3 border-b border-white/10">
              <span className="text-slate-300">Delivery Charge</span>
              <span className="font-semibold">₹{data.delivery_charge}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-white/10">
              <span className="text-slate-300">GST</span>
              <span className="font-semibold">₹{data.gst_amount}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-white/10">
              <span className="text-slate-300">Discount</span>
              <span className="font-semibold text-green-400">
                ₹{data.discount_amount}
              </span>
            </div>
            <div className="flex items-end justify-between pt-6">
              <div>
                <p className="text-sm text-slate-400">Total Paid</p>

                <h2 className="text-4xl font-bold mt-2">
                  ₹{data.total_amount}
                </h2>
              </div>

              <div className="text-right">
                <p className="text-xs text-slate-400">Payment Status</p>

                <div className="mt-2">
                  <PaymentBadge value={data.payment_status} />
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center text-sm text-slate-400">
            Created on {formatDate(data.created_at)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;

/* ---------------- Components ---------------- */

const Info = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    {icon && <div className="mt-1 text-slate-400">{icon}</div>}

    <div>
      <p className="text-xs text-slate-400">{label}</p>

      <p className="text-sm font-semibold text-slate-900 mt-1 leading-relaxed">
        {value || "—"}
      </p>
    </div>
  </div>
);

const StatusBadge = ({ value }) => {
  const status = value?.toLowerCase();

  const styles =
    status === "delivered"
      ? "bg-green-100 text-green-700"
      : status === "cancelled"
        ? "bg-red-100 text-red-700"
        : "bg-orange-100 text-orange-700";

  return (
    <span
      className={`px-4 py-2 rounded-full text-xs font-semibold capitalize ${styles}`}
    >
      {value}
    </span>
  );
};

const PaymentBadge = ({ value }) => {
  const paid = value?.toLowerCase() === "paid";

  return (
    <span
      className={`px-4 py-2 rounded-full text-xs font-semibold capitalize ${
        paid ? "bg-blue-100 text-blue-700" : "bg-yellow-100 text-yellow-700"
      }`}
    >
      {value}
    </span>
  );
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
