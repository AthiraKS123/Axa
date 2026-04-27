import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchOrderDetails } from "../../api/OrdersApi";

export default function OrderDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrderDetails(id).then(setOrder);
  }, [id]);

  if (!order) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading order...
      </div>
    );
  }

  // ✅ Better status styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "paid":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "cancelled":
        return "bg-red-500";
      default:
        return "bg-gray-400";
    }
  };

  // ✅ Calculate items total
  const itemsTotal = order.items?.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Order #{order.id}
          </h1>
          <p className="text-sm text-gray-500">
            {new Date(order.created_at).toLocaleString()}
          </p>

          {/* ✅ Can Image */}
          {order.can_image && (
            <img
              src={order.can_image}
              alt="can"
              className="w-20 h-20 rounded-xl object-cover mt-3"
            />
          )}
        </div>

        <button
          onClick={() => navigate(-1)}
          className="bg-white border px-4 py-2 rounded-lg shadow hover:bg-gray-100"
        >
          ← Back
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* LEFT SIDE */}
        <div className="lg:col-span-2 space-y-6">
          {/* CUSTOMER */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-gray-500 text-sm mb-2">Customer</h2>
            <p className="text-xl font-semibold">{order.user_name}</p>
            <p className="text-gray-500">{order.phone_number}</p>
          </div>

          {/* ITEMS */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-gray-500 text-sm mb-4">Items</h2>

            <div className="space-y-4">
              {order.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b pb-3"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.can_name}
                      className="w-16 h-16 rounded-xl object-cover"
                    />
                    <div>
                      <p className="font-semibold">{item.can_name}</p>
                      <p className="text-xs text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                  </div>

                  {/* ✅ Correct total price */}
                  <p className="font-semibold text-gray-700">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ADDONS */}
          {order.addons?.length > 0 && (
            <div className="bg-white rounded-2xl shadow p-5">
              <h2 className="text-gray-500 text-sm mb-4">Add-ons</h2>

              {order.addons.map((addon) => (
                <div
                  key={addon.id}
                  className="flex justify-between items-center border-b pb-3 mb-3"
                >
                  <div className="flex gap-4 items-center">
                    <img
                      src={addon.image}
                      alt={addon.name}
                      className="w-14 h-14 rounded-lg"
                    />
                    <div>
                      <p className="font-medium">{addon.name}</p>
                      <p className="text-xs text-gray-500">
                        Qty: {addon.quantity}
                      </p>
                    </div>
                  </div>

                  <p className="font-medium">
                    ₹{addon.price * addon.quantity}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* MAP */}
          <div className="bg-white rounded-2xl shadow overflow-hidden">
            <div className="p-5">
              <h2 className="text-gray-500 text-sm mb-3">
                Delivery Location
              </h2>
            </div>

            {order.latitude && order.longitude ? (
              <iframe
                title="map"
                width="100%"
                height="250"
                src={`https://maps.google.com/maps?q=${order.latitude},${order.longitude}&z=15&output=embed`}
              />
            ) : (
              <div className="p-5 text-gray-500 text-sm">
                Location not available
              </div>
            )}

            {/* ✅ Address */}
            <div className="p-5 text-sm text-gray-600">
              <p className="font-medium">Address:</p>
              <p>{order.address}</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="space-y-6">
          {/* STATUS */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-gray-500 text-sm mb-3">Status</h2>

            <span
              className={`text-white px-3 py-1 rounded-full text-xs ${getStatusStyle(
                order.status
              )}`}
            >
              {order.status}
            </span>

            <div className="mt-4 text-sm text-gray-600 space-y-1">
              <p>
                Scheduled:{" "}
                {order.scheduled_date
                  ? new Date(order.scheduled_date).toLocaleDateString()
                  : "-"}
              </p>

              <p>
                Delivered:{" "}
                {order.delivered_at
                  ? new Date(order.delivered_at).toLocaleString()
                  : "-"}
              </p>
            </div>

            {/* ✅ Booking Type */}
            <div className="mt-3">
              <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                {order.booking_type}
              </span>
            </div>

            {/* ✅ Driver */}
            <p className="mt-3 text-sm text-gray-600">
              Driver: {order.driver ? order.driver : "Not Assigned"}
            </p>
          </div>

          {/* PAYMENT */}
          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-gray-500 text-sm mb-4">Payment</h2>

            <div className="space-y-2 text-sm">
              {/* ✅ Items total */}
              <div className="flex justify-between">
                <span>Items Total</span>
                <span>₹{itemsTotal}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span>₹{order.delivery_charge}</span>
              </div>

              <div className="flex justify-between">
                <span>GST</span>
                <span>₹{order.gst_amount}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery GST</span>
                <span>₹{order.delivery_gst}</span>
              </div>

              <div className="flex justify-between text-red-500">
                <span>Discount</span>
                <span>- ₹{order.discount_amount}</span>
              </div>

              <div className="flex justify-between text-lg font-bold border-t pt-3 mt-3">
                <span>Total</span>
                <span>₹{order.total_amount}</span>
              </div>
            </div>
          </div>

          {/* INFO */}
          <div className="bg-white rounded-2xl shadow p-5 text-sm text-gray-600 space-y-2">
            <p>Booking: {order.booking_type}</p>
            <p>Quantity: {order.quantity}</p>
            <p>User ID: {order.user}</p>
            <p>Zone: {order.zone}</p>
          </div>
        </div>
      </div>
    </div>
  );
}