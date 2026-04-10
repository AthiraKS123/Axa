import React, { useEffect, useState } from "react";
import { fetchUpcomingOrders } from "../../api/OrdersApi";
import { useNavigate } from "react-router-dom";

export default function UpcomingOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);
  const [count, setCount] = useState(0);

  const navigate = useNavigate();
  const pageSize = 10;

  useEffect(() => {
    getOrders(page);
  }, [page]);

  const getOrders = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await fetchUpcomingOrders(pageNumber);

      setOrders(data.results || []);
      setNext(data.next);
      setPrevious(data.previous);
      setCount(data.count);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const statusColor = (status) => {
    if (status === "paid") return "bg-green-500";
    if (status === "pending") return "bg-yellow-500";
    return "bg-gray-400";
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Upcoming Orders
          </h1>
          <p className="text-sm text-gray-500">Track and manage orders</p>
        </div>

        <input
          placeholder="Search..."
          className="px-4 py-2 bg-white border rounded-lg text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 outline-none"
        />
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500">Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="p-6 text-center text-gray-500">No orders found</div>
        ) : (
          <>
            <table className="w-full text-sm">
              {/* HEADER */}
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="px-6 py-4 text-left">#</th>
                  <th className="px-6 py-4 text-left">Customer</th>
                  <th className="px-6 py-4 text-left">Phone</th>
                  <th className="px-6 py-4 text-left">Area</th>
                  <th className="px-6 py-4 text-left">Date</th>
                  <th className="px-6 py-4 text-left">Amount</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-center">Action</th>
                </tr>
              </thead>

              {/* BODY */}
    <tbody>
  {orders.map((order, index) => (
    <tr
      key={order.id}
      className="hover:bg-gray-50 transition"
      style={{ borderSpacing: "0 10px" }}
    >
                    {/* SERIAL */}
                    <td className="px-6 py-4 font-medium text-gray-700">
                      {(page - 1) * pageSize + index + 1}
                    </td>

                    {/* CUSTOMER */}
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={order.can_image}
                        className="w-9 h-9 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-800">
                          {order.user_name}
                        </p>
                        <p className="text-xs text-gray-400">#{order.id}</p>
                      </div>
                    </td>

                    {/* PHONE */}
                    <td className="px-6 py-4 text-gray-600">
                      {order.phone_number}
                    </td>

                    {/* AREA */}
                    <td className="px-6 py-4 text-gray-600">
                      {order.zone?.name || "-"}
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
                      <span
                        className={`px-3 py-1 text-xs rounded-full font-medium ${
                          order.status === "paid"
                            ? "bg-green-100 text-green-600"
                            : "bg-orange-100 text-orange-600"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => navigate(`/upcoming-orders/${order.id}`)}
                        className="px-4 py-1.5 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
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
  <div className="flex items-center gap-2">
    <button
      disabled={!previous}
      onClick={() => setPage((p) => p - 1)}
      className="px-3 py-1 rounded border text-sm disabled:opacity-40"
    >
      Prev
    </button>

    <span className="px-3 py-1 bg-indigo-500 text-white rounded text-sm">
      {page}
    </span>

    <button
      disabled={!next}
      onClick={() => setPage((p) => p + 1)}
      className="px-3 py-1 rounded border text-sm disabled:opacity-40"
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
