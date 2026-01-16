import React, { useEffect, useState } from "react";
import { fetchRejectedCustomers } from "../../api/CustomersApi";

const RejectedCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadRejectedCustomers();
  }, []);

  const loadRejectedCustomers = async () => {
    try {
      setLoading(true);
      const data = await fetchRejectedCustomers();
      setCustomers(data.results || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load rejected customers");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (customer) => {
    console.log("View customer:", customer);
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">Loading rejected customers...</div>
    );
  }

  if (error) {
    return <div className="p-6 text-red-500 font-medium">{error}</div>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Rejected Customers
        </h1>
        <span className="text-sm text-gray-500">Total: {customers.length}</span>
      </div>

      {customers.length === 0 ? (
        <div className="bg-white p-6 rounded-xl shadow text-gray-500">
          No rejected customers found.
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="px-6 py-4 text-left font-medium">Name</th>
                <th className="px-6 py-4 text-left font-medium">Phone</th>
                <th className="px-6 py-4 text-left font-medium">Address</th>
                <th className="px-6 py-4 text-left font-medium">Status</th>
                <th className="px-6 py-4 text-center font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {customers.map((c, index) => (
                <tr
                  key={c.customer_id}
                  className={`transition ${
                    index % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-blue-50`}
                >
                  <td className="px-6 py-4 font-medium text-gray-800">
                    {c.first_name || "-"}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{c.phone_number}</td>

                  <td className="px-6 py-4 text-gray-600">
                    {c.address || "-"}
                  </td>

                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">
                      Rejected
                    </span>
                  </td>

                  <td className="px-6 py-4 text-center">
  <button
    onClick={() => handleView(c)}
    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium 
               text-blue-600 bg-blue-50 rounded-full 
               hover:bg-blue-100 hover:text-blue-700 
               transition"
  >
    View
  </button>
</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RejectedCustomers;
