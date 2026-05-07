import React, { useEffect, useState } from "react";
import { fetchCompletedOrders } from "../../api/OrdersApi";
import { useNavigate } from "react-router-dom";

export default function CompletedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);
  const [next, setNext] = useState(null);
  const [previous, setPrevious] = useState(null);

  const navigate = useNavigate();
  const pageSize = 10;

  useEffect(() => {
    getCompletedOrders(page);
  }, [page]);

  const getCompletedOrders = async (pageNumber) => {
    try {
      setLoading(true);
      const data = await fetchCompletedOrders(pageNumber);

      setOrders(data.results || []);
      setNext(data.next);
      setPrevious(data.previous);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-[#f8fafc] min-h-screen">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          Completed Orders
        </h1>
        <p className="text-sm text-gray-500">
          View all delivered/completed orders
        </p>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-6 text-center text-gray-500">
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No completed orders
          </div>
        ) : (
          <>
           <table className="w-full text-sm">
  <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
    <tr>
      <th className="px-6 py-4 text-left">#</th>
      <th className="px-6 py-4 text-left">Customer</th>
      <th className="px-6 py-4 text-left">Zone / Area</th>
      <th className="px-6 py-4 text-left">Date</th>
      <th className="px-6 py-4 text-left">Amount</th>
      <th className="px-6 py-4 text-left">Status</th>
      <th className="px-6 py-4 text-left">Action</th>
    </tr>
  </thead>

  <tbody>
    {orders.map((order, index) => (
      <tr key={order.id} className="hover:bg-gray-50">

        {/* INDEX */}
        <td className="px-6 py-4">
          {(page - 1) * pageSize + index + 1}
        </td>

     <td className="px-6 py-4">
  <div className="flex items-center gap-3">
    
    {/* Avatar (with fallback) */}
    {order.can_image ? (
      <img
        src={order.can_image}
        className="w-9 h-9 rounded-full object-cover"
        alt=""
      />
    ) : (
      <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium text-gray-600">
        {order.user_name?.charAt(0) || "U"}
      </div>
    )}

    {/* Name + ID only */}
    <div>
      <p className="font-medium text-gray-800">
        {order.user_name || "Unknown"}
      </p>
      <p className="text-xs text-gray-400">
        #{order.id}
      </p>
    </div>

  </div>
</td>

        {/* ZONE / AREA */}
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
          <span className="px-3 py-1 text-xs rounded-full font-medium bg-green-100 text-green-600">
            {order.status}
          </span>
        </td>
        <td className="px-6 py-4">
  <button
    onClick={() => navigate(`/orders/completed/${order.id}`)}
    className="px-3 py-1 text-sm bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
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