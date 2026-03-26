import React, { useEffect, useState } from "react";
import { fetchUpcomingOrders } from "../../api/OrdersApi";
import { useNavigate } from "react-router-dom";

export default function UpcomingOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    getOrders();
  }, []);

  const getOrders = async () => {
    try {
      setLoading(true);
      const data = await fetchUpcomingOrders();
      setOrders(data.results);
    } catch (err) {
      console.error(err);
      setError("Failed to load orders");
    } finally {
      setLoading(false);
    }
  };

  const handleView = (orderId) => {
    navigate(`/upcoming-orders/${orderId}`);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-indigo-600">
          Upcoming Orders
        </h2>

        <input
          type="text"
          placeholder="Search Here"
          className="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm mb-6">
        <div className="flex items-center gap-6">
          <span className="text-sm font-medium text-indigo-600">Filters</span>

          <select className="filter-select">
            <option>All Categories</option>
          </select>

          <select className="filter-select">
            <option>All Locations</option>
          </select>

          <select className="filter-select">
            <option>All Time</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden pl-7">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading orders...</div>
        ) : error ? (
          <div className="p-6 text-center text-red-500">{error}</div>
        ) : (
          <table className="w-full text-sm table-fixed border-separate border-spacing-y-4">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="th text-left">Sl No</th>
                <th className="th text-left">Order Id</th>
                <th className="th text-left">Customer</th>
                <th className="th text-left">Area</th>
                <th className="th text-left">Delivery Date</th>
                <th className="th text-left">Status</th>
                <th className="th text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {orders.map((order, index) => (
                <tr
                  key={order.order_id}
                  className="hover:bg-indigo-50/40 transition"
                >
                  <td className="td">
                    {(index + 1).toString().padStart(2, "0")}
                  </td>
                  <td className="td">#{order.order_id}</td>
                  <td className="td">{order.customer_name}</td>
                  <td className="td">{order.area}</td>
                  <td className="td">
                    {new Date(order.delivery_date).toLocaleDateString()}
                  </td>
                  <td className="td">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-600">
                      {order.status}
                    </span>
                  </td>
                  <td className="td text-center">
                    <button
                      onClick={() => handleView(order.order_id)}
                      className="px-4 py-1.5 text-indigo-600 border border-indigo-300 rounded-full text-xs font-medium hover:bg-indigo-100 transition"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Pagination UI */}
        <div className="flex justify-center items-center gap-2 p-4 text-sm text-gray-500">
          <button className="hover:text-indigo-600">‹ Previous</button>
          <button className="w-7 h-7 flex items-center justify-center rounded bg-indigo-500 text-white">
            1
          </button>
          <button className="hover:text-indigo-600">2</button>
          <button className="hover:text-indigo-600">3</button>
          <button className="hover:text-indigo-600">Next ›</button>
        </div>
      </div>
    </div>
  );
}
