import React, { useEffect, useState } from "react";
import {
  fetchUpcomingOrders,
  fetchScheduledOrders,
  fetchInstantOrders,
  updateOrderStatus,
} from "../../api/OrdersApi";
import { useNavigate } from "react-router-dom";

export default function UpcomingOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);

  const [activeTab, setActiveTab] = useState("upcoming");

  const [updatingId, setUpdatingId] = useState(null);
  const [updatedId, setUpdatedId] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState({});

  const navigate = useNavigate();
  const pageSize = 10;

  // 🔹 UPCOMING
  const getUpcomingOrders = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await fetchUpcomingOrders(pageNumber);

      setOrders(data.results || []);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 SCHEDULED
  const getScheduledOrders = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await fetchScheduledOrders(pageNumber);

      setOrders(data.results || []);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 INSTANT
  const getInstantOrders = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await fetchInstantOrders(pageNumber);

      setOrders(data.results || []);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 SWITCH API
  useEffect(() => {
    if (activeTab === "upcoming") {
      getUpcomingOrders(page);
    } else if (activeTab === "scheduled") {
      getScheduledOrders(page);
    } else if (activeTab === "instant") {
      getInstantOrders(page);
    }
  }, [page, activeTab]);

  // 🔹 STATUS UPDATE
  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      await updateOrderStatus(orderId, { status: newStatus });

      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: newStatus } : o
        )
      );

      setUpdatedId(orderId);
      setTimeout(() => setUpdatedId(null), 2000);

      setSelectedStatus((prev) => {
        const copy = { ...prev };
        delete copy[orderId];
        return copy;
      });
    } catch (err) {
      console.error("Status update failed:", err);
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Orders Management
          </h1>
          <p className="text-sm text-gray-500">
            Track and manage all orders
          </p>
        </div>

        <input
          placeholder="Search..."
          className="px-4 py-2 bg-white border rounded-lg text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      {/* 🔹 TABS */}
      <div className="flex gap-4 mb-6">
        {["upcoming", "scheduled", "instant"].map((tab) => (
          <button
            key={tab}
            onClick={() => {
              setActiveTab(tab);
              setPage(1);
            }}
            className={`px-4 py-2 rounded-lg text-sm capitalize ${
              activeTab === tab
                ? "bg-indigo-500 text-white"
                : "bg-white border"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 🔹 TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No orders found
          </div>
        ) : (
          <>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">#</th>
                  <th className="px-6 py-4 text-left">Customer</th>
                  <th className="px-6 py-4 text-left">Area</th>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Amount</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order, index) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    {/* ID */}
                    <td className="px-6 py-4 font-medium text-gray-700">
                      {(page - 1) * pageSize + index + 1}
                    </td>

                    {/* CUSTOMER */}
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={order.can_image}
                        className="w-9 h-9 rounded-lg object-cover"
                        alt=""
                      />
                      <div>
                        <p className="font-medium text-gray-800">
                          {order.user_name}
                        </p>
                        <p className="text-xs text-gray-400">
                          #{order.id}
                        </p>

                        {/* TAGS */}
                        {order.booking_type === "scheduled" && (
                          <span className="text-xs bg-purple-100 text-purple-600 px-2 py-0.5 rounded">
                            Scheduled
                          </span>
                        )}

                        {order.booking_type === "instant" && (
                          <span className="text-xs bg-yellow-100 text-yellow-600 px-2 py-0.5 rounded ml-1">
                            Instant
                          </span>
                        )}
                      </div>
                    </td>

                    {/* AREA */}
                    <td className="px-6 py-4 text-gray-600">
                      {order.zone?.name || order.address || "-"}
                    </td>

                    {/* DATE */}
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(order.created_at).toLocaleDateString()}
                    </td>

                    {/* AMOUNT */}
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      ₹{order.total_amount}
                    </td>

                    {/* STATUS */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 text-xs rounded-full font-medium capitalize ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-600"
                              : order.status === "dispatched"
                              ? "bg-blue-100 text-blue-600"
                              : order.status === "cancelled"
                              ? "bg-red-100 text-red-600"
                              : order.status === "pending"
                              ? "bg-yellow-100 text-yellow-600"
                              : "bg-orange-100 text-orange-600"
                          }`}
                        >
                          {order.status}
                        </span>

                        <select
                          disabled={updatingId === order.id}
                          value={selectedStatus[order.id] || ""}
                          onChange={(e) => {
                            const value = e.target.value;

                            setSelectedStatus((prev) => ({
                              ...prev,
                              [order.id]: value,
                            }));

                            handleStatusChange(order.id, value);
                          }}
                          className="border px-2 py-1 text-xs rounded"
                        >
                          <option value="" disabled>
                            {updatingId === order.id
                              ? "Updating..."
                              : "Change"}
                          </option>
                          <option value="dispatched">
                            Dispatched
                          </option>
                          <option value="cancelled">
                            Cancelled
                          </option>
                        </select>
                      </div>
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() =>
                          navigate(`/upcoming-orders/${order.id}`)
                        }
                        className="px-4 py-1.5 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* PAGINATION */}
            <div className="flex justify-center items-center px-6 py-4">
              <div className="flex gap-2">
                <button
                  disabled={!previous}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3 py-1 border rounded text-sm disabled:opacity-40"
                >
                  Prev
                </button>

                <span className="px-3 py-1 bg-indigo-500 text-white rounded text-sm">
                  {page}
                </span>

                <button
                  disabled={!next}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1 border rounded text-sm disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}