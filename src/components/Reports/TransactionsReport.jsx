import React, { useEffect, useState } from "react";
import { fetchTransactionById } from "../../api/ReportsApi";
import TransactionDetails from "./TransactionDetails";
import { fetchTransactionsReport } from "../../api/ReportsApi";

const TransactionsReport = () => {
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [details, setDetails] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

  const handleView = async (id) => {
    setSelectedId(id);
    setLoadingDetails(true);

    try {
      const res = await fetchTransactionById(id);
      setDetails(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingDetails(false);
    }
  };
  const getTransactions = async () => {
    try {
      const res = await fetchTransactionsReport();
      setData(res.results || []);
      setSummary(res.summary || {});
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTransactions();
  }, []);

  if (loading) {
    return <div className="p-8 text-gray-500">Loading...</div>;
  }

  return (
    <div className="bg-[#f6f7fb] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-6 space-y-8">
        {/* 🔷 Header */}
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Transactions</h1>
          <p className="text-sm text-gray-500">
            Overview of all payment activity
          </p>
        </div>

        {/* 🔹 Summary */}
        {summary && (
          <div className="bg-white rounded-2xl shadow-sm px-6 py-5">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              <Stat label="Revenue" value={`₹${summary.total_revenue}`} />
              <Stat label="Orders" value={summary.total_orders} />
              <Stat label="GST" value={`₹${summary.total_gst}`} />
              <Stat
                label="Delivery GST"
                value={`₹${summary.total_delivery_gst}`}
              />
              <Stat
                label="Delivery"
                value={`₹${summary.total_delivery_charge}`}
              />
              <Stat label="Discount" value={`₹${summary.total_discount}`} />
            </div>
          </div>
        )}

        {/* 🔹 Table */}
        <div className="bg-white rounded-2xl shadow-sm">
          {/* Header */}
          <div className="px-6 py-4 flex justify-between items-center">
            <h2 className="text-sm font-semibold text-gray-800">
              Transactions List
            </h2>
            <span className="text-xs text-gray-400">{data.length} entries</span>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-gray-400 text-xs uppercase">
                <tr>
                  <th className="px-6 py-3 text-left">Customer</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-center">Status</th>
                  <th className="px-6 py-3 text-right">Amount</th>
                  <th className="px-6 py-3 text-center">Payment</th>
                  <th className="px-6 py-3 text-left">Date</th>
                  <th className="px-6 py-3 text-right">Action</th>
                </tr>
              </thead>

              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    {/* Customer */}
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">
                        {item.user_name}
                      </div>
                      <div className="text-xs text-gray-400">#{item.id}</div>
                    </td>

                    {/* Type */}
                    <td className="px-6 py-4 text-gray-600 capitalize">
                      {item.booking_type}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4 text-center">
                      <StatusBadge value={item.status} />
                    </td>

                    {/* Amount */}
                    <td className="px-6 py-4 text-right font-semibold text-gray-900">
                      ₹{item.total_amount}
                    </td>

                    {/* Payment */}
                    <td className="px-6 py-4 text-center">
                      <PaymentBadge value={item.payment_status} />
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4 text-gray-500 text-sm">
                      {formatDate(item.created_at)}
                    </td>
 <td className="px-6 py-4">
  <div className="flex justify-end">
    <button
      onClick={() => handleView(item.id)}
      className="
        inline-flex items-center justify-center
        px-3 py-1.5
        rounded-lg
        bg-slate-600
        hover:bg-slate-800
        text-white
        text-sm font-medium
        transition
      "
    >
      View
    </button>
  </div>
</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {data.length === 0 && (
              <div className="p-8 text-center text-gray-400">
                No transactions available
              </div>
            )}
          </div>
        </div>
      </div>
      {selectedId && (
        <TransactionDetails
          data={details}
          loading={loadingDetails}
          onClose={() => {
            setSelectedId(null);
            setDetails(null);
          }}
        />
      )}
    </div>
  );
};

export default TransactionsReport;

/* 🔹 Stat */
const Stat = ({ label, value }) => (
  <div>
    <p className="text-xs text-gray-400">{label}</p>
    <p className="text-lg font-semibold text-gray-900 mt-1">{value}</p>
  </div>
);

/* 🔹 Badges */
const StatusBadge = ({ value }) => {
  const style =
    value === "delivered"
      ? "bg-green-50 text-green-600"
      : "bg-yellow-50 text-yellow-600";

  return (
    <span className={`px-2.5 py-1 text-xs rounded-full ${style}`}>{value}</span>
  );
};

const PaymentBadge = ({ value }) => {
  const style =
    value === "paid" ? "bg-blue-50 text-blue-600" : "bg-red-50 text-red-600";

  return (
    <span className={`px-2.5 py-1 text-xs rounded-full ${style}`}>{value}</span>
  );
};
