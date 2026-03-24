import React, { useEffect, useState } from "react";
import {
  fetchApprovedCustomers,
  fetchCustomerDetails,
} from "../../api/CustomersApi";
import ApprovedCustomerDetailsModal from "./ApprovedCustomerDetailsModal";

export default function ApprovedCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [page, setPage] = useState(1);
const [next, setNext] = useState(null);
const [previous, setPrevious] = useState(null);
const [count, setCount] = useState(0);

useEffect(() => {
  loadCustomers(page);
}, [page, search]);

 const loadCustomers = async (pageNumber = 1) => {
  try {
    setLoading(true);

    const data = await fetchApprovedCustomers({
      page: pageNumber,
      limit: 10,
      search: search,
    });

    setCustomers(data.results || []);
    setNext(data.next);
    setPrevious(data.previous);
    setCount(data.count || 0);
  } catch (err) {
    console.error(err);
    setError("Failed to load approved customers");
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading approved customers...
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
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="text-lg font-semibold text-blue-600">
            Approved Customers
          </h1>

          <div className="relative w-full sm:w-64">
            <input
              type="text"
              placeholder="Search Here"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-gray-300 px-4 py-2 pl-10 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              🔍
            </span>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500">
              <tr>
                <th className="py-3 px-4">Sl No</th>
                <th className="py-3 px-4">Customers Id</th>
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Area</th>
                <th className="py-3 px-4">Phone Number</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c, index) => (
                <tr key={c.user_id} className="hover:bg-gray-50">
                  <td className="py-3 px-4">
                    {String(index + 1).padStart(2, "0")}
                  </td>

                  <td className="py-3 px-4 font-medium">#{c.user_id}</td>

                  <td className="py-3 px-4">{c.name || "—"}</td>

                  <td className="py-3 px-4">{c.area || "—"}</td>

                  <td className="py-3 px-4">{c.phone_number || "—"}</td>

                  <td className="py-3 px-4">
                    <span
                      className={`px-3 py-1 text-xs font-medium rounded-full
          border ${
            c.status === "approved"
              ? "text-green-600 bg-green-100 border-green-300"
              : "text-gray-600 bg-gray-100 border-gray-300"
          }`}
                    >
                      {c.status}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={async () => {
                        try {
                          setDetailsLoading(true);
                          const data = await fetchCustomerDetails(c.user_id);
                          setSelectedCustomer(data);
                        } catch (err) {
                          console.error(err);
                        } finally {
                          setDetailsLoading(false);
                        }
                      }}
                      className="px-4 py-1.5 text-xs font-medium text-blue-600
          border border-blue-500 rounded-full
          hover:bg-blue-50 transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {customers.length === 0 && (
                <tr>
                  <td colSpan="7" className="text-center py-10 text-gray-500">
                    No approved customers found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination (UI only for now) */}
       <div className="flex justify-between items-center mt-6 text-sm text-gray-500">
  <button
    disabled={!previous}
    onClick={() => setPage((prev) => prev - 1)}
    className={`px-4 py-2 rounded-lg ${
      previous
        ? "bg-gray-200 hover:bg-gray-300"
        : "bg-gray-100 text-gray-400 cursor-not-allowed"
    }`}
  >
    Previous
  </button>

  <span>
    Page {page} | Total: {count}
  </span>

  <button
    disabled={!next}
    onClick={() => setPage((prev) => prev + 1)}
    className={`px-4 py-2 rounded-lg ${
      next
        ? "bg-gray-200 hover:bg-gray-300"
        : "bg-gray-100 text-gray-400 cursor-not-allowed"
    }`}
  >
    Next
  </button>
</div>
      </div>
      {selectedCustomer && (
        <ApprovedCustomerDetailsModal
          customer={selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
        />
      )}
    </div>
  );
}
