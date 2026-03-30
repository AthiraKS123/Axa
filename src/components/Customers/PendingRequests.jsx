import React, { useEffect, useState } from "react";
import {
  fetchCustomerDetails,
  fetchPendingCustomers,
  approveCustomer,
  rejectCustomer,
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

      // normalize: ensure every customer has customer_id
      const normalized = data.results.map((c) => ({
        ...c,
        customer_id: c.customer_id || c.id,
      }));

      setCustomers(normalized);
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
    <div className="bg-gray-100 min-h-screen">
      {/* ================= DETAILS PAGE ================= */}
      {selectedCustomer ? (
        <CustomerDetailsModal
          customer={selectedCustomer}
          onApprove={async () => {
            await approveCustomer(selectedCustomer.customer_id, true);
            alert("Customer approved successfully");
            setSelectedCustomer(null);
            loadCustomers(); // this refreshes the list
          }}
          onReject={async () => {
            try {
              await rejectCustomer(selectedCustomer.customer_id);

              alert("Customer rejected successfully");

              // remove rejected customer from list
              setCustomers((prev) =>
                prev.filter(
                  (c) => c.customer_id !== selectedCustomer.customer_id,
                ),
              );

              setSelectedCustomer(null);
            } catch (err) {
              console.error(err);
              alert("Failed to reject customer");
            }
          }}
          onClose={() => setSelectedCustomer(null)}
        />
      ) : (
        /* ================= LIST PAGE ================= */
        <div className="p-6">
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
                    {/* <th className="px-4 py-3">Address</th> */}
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-center">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((c, index) => (
                    <tr key={c.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        {String(index + 1).padStart(2, "0")}
                      </td>
                      <td className="px-4 py-3 font-medium">
                        #{c.customer_id}
                      </td>
                      <td className="px-4 py-3">{c.name}</td>
                      {/* <td className="px-4 py-3">{c.address}</td> */}
                      <td className="px-4 py-3">{c.phone_number}</td>
                      <td className="px-4 py-3">
                        <span className="px-3 py-1 rounded-full text-xs bg-orange-100 text-orange-600">
                          Pending
                        </span>
                      </td>
                      <td className="px-4 py-3 text-center">
                        <button
                          onClick={async () => {
                            const data = await fetchCustomerDetails(
                              c.customer_id || c.id,
                            );
                            const customerData = {
                              ...data,
                              customer_id: data.customer_id || data.id, // ensure customer_id exists
                            };
                            setSelectedCustomer(customerData);
                          }}
                          className="px-4 py-1.5 text-xs text-blue-600 border border-blue-500 rounded-lg hover:bg-blue-50"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
