import React, { useEffect, useState } from "react";
import {
  fetchCustomerDetails,
  fetchPendingCustomers,
  approveCustomer,
} from "../../api/CustomersApi";
import CustomerDetailsModal from "./CustomerDetailsModal";

export default function PendingCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  // const [approvingId, setApprovingId] = useState(null);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const data = await fetchPendingCustomers({
        page: 1,
        limit: 10,
        search: search,
      });
      setCustomers(data.results);
    } catch (err) {
      console.error(err);
      setError("Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCustomers();
  }, [search]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading pending customers...
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="text-lg font-semibold text-gray-800">
            Pending Customer Requests
          </h1>

          <input
            type="text"
            placeholder="Search customers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 border border-gray-300 rounded-lg px-4 py-2 text-sm
              focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-4 py-3">Sl No</th>
                <th className="px-4 py-3">Customer ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Address</th>
                <th className="px-4 py-3">Phone Number</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="">
              {customers.map((c, index) => (
                <tr key={c.id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3">
                    {String(index + 1).padStart(2, "0")}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-700">
                    #{c.customer_id}
                  </td>
                  <td className="px-4 py-3 text-gray-700">{c.name}</td>
                  <td className="px-4 py-3 text-gray-600">{c.address}</td>
                  <td className="px-4 py-3 text-gray-600">{c.phone_number}</td>
                  <td className="px-4 py-3">
                    <span
                      className="inline-flex items-center px-3 py-1 rounded-full
                      text-xs font-medium text-orange-600 bg-orange-100"
                    >
                      Pending
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center flex justify-center gap-2">
                    {/* View */}
                    <button
                      onClick={async () => {
                        const data = await fetchCustomerDetails(c.id);
                        setSelectedCustomer(data);
                      }}
                      className="px-4 py-1.5 text-xs font-medium text-blue-600
      border border-blue-500 rounded-lg
      hover:bg-blue-50 transition"
                    >
                      View
                    </button>

                    {/* Approve */}
                    <button
                      onClick={async () => {
                        try {
                          await approveCustomer(c.id);
                          loadCustomers(); // refresh pending list
                        } catch (err) {
                          console.error(err);
                          alert("Failed to approve customer");
                        }
                      }}
                      className="px-4 py-1.5 text-xs font-medium text-green-600
      border border-green-500 rounded-lg
      hover:bg-green-50 transition"
                    >
                      Approve
                    </button>
                      <button
    onClick={async () => {
      const confirmReject = window.confirm(
        "Are you sure you want to reject this customer?"
      );
      if (!confirmReject) return;

      try {
        await approveCustomer(c.id, false);
        loadCustomers();
      } catch (err) {
        console.error(err);
        alert("Failed to reject customer");
      }
    }}
    className="px-4 py-1.5 text-xs font-medium text-red-600
      border border-red-500 rounded-lg
      hover:bg-red-50 transition"
  >
    Reject
  </button>
                  </td>
                </tr>
              ))}

              {customers.length === 0 && (
                <tr>
                  <td colSpan="6" className="text-center py-10 text-gray-500">
                    No pending requests found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (UI only) */}
        <div className="flex justify-between items-center mt-6 text-sm text-gray-600">
          <button className="px-3 py-1 rounded hover:bg-gray-100">
            &lt; Previous
          </button>

          <span className="px-3 py-1 rounded bg-blue-600 text-white">1</span>

          <button className="px-3 py-1 rounded hover:bg-gray-100">
            Next &gt;
          </button>
        </div>
      </div>
      {selectedCustomer && (
        <CustomerDetailsModal
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}
    </div>
  );
}
