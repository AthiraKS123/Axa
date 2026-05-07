import React, { useEffect, useState } from "react";
import { fetchCompletedOrderDetails } from "../../api/OrdersApi";
import { useParams } from "react-router-dom";

export default function CompletedOrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getOrder();
  }, []);

  const getOrder = async () => {
    try {
      const data = await fetchCompletedOrderDetails(id); // ✅ correct API
      console.log("ORDER:", data);
      setOrder(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return <div className="p-6 text-gray-500">Loading...</div>;

  if (!order)
    return <div className="p-6 text-gray-500">No data found</div>;

  // ✅ Safe defaults
  const items = order.items || [];
  const products = order.product_items || [];
  const payments = order.payments || [];

return (
  <div className="p-8 bg-gray-100 min-h-screen">
    <h1 className="text-3xl font-semibold mb-6 text-gray-800">
      Order #{order.id}
    </h1>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

      {/* LEFT SIDE */}
      <div className="lg:col-span-2 space-y-6">

        {/* CUSTOMER CARD */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Customer</h2>
          <p className="font-medium">{order.customer_name}</p>
          <p className="text-gray-500">{order.customer_phone}</p>
          <p className="text-gray-500">{order.address}</p>
        </div>

        {/* ITEMS CARD */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Items</h2>

          {items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b py-3 last:border-none"
            >
              <div>
                <p className="font-medium">{item.can_name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {item.quantity}
                </p>
              </div>
              <p className="font-semibold">
                ₹{Number(item.price).toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        {/* PRODUCTS */}
        {products.length > 0 && (
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">Products</h2>

            {products.map((p) => (
              <div
                key={p.id}
                className="flex justify-between border-b py-3 last:border-none"
              >
                <p className="font-medium">{p.product_name}</p>
                <p className="text-sm text-gray-500">
                  Qty: {p.quantity}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* DELIVERY IMAGE */}
        {order.delivery_proof_image && (
          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-lg font-semibold mb-4">
              Delivery Proof
            </h2>
            <img
              src={order.delivery_proof_image}
              alt="proof"
              className="w-full max-w-sm rounded-xl border"
            />
          </div>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="space-y-6">

        {/* STATUS CARD */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Status</h2>

          <span className="inline-block px-3 py-1 text-sm rounded-full bg-green-100 text-green-600 font-medium mb-3">
            {order.status}
          </span>

          <p className="text-sm text-gray-500">
            Scheduled: {order.scheduled_date}
          </p>

          <p className="text-sm text-gray-500">
            Delivered:{" "}
            {order.delivered_at
              ? new Date(order.delivered_at).toLocaleString()
              : "-"}
          </p>
        </div>

        {/* DRIVER */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Driver</h2>
          <p className="font-medium">{order.driver_name}</p>
        </div>

        {/* SUMMARY */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Summary</h2>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Can Type</span>
              <span>{order.can_type_name}</span>
            </div>

            <div className="flex justify-between">
              <span>Quantity</span>
              <span>{order.quantity}</span>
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
              <span>Discount</span>
              <span>₹{order.discount_amount}</span>
            </div>

            <div className="border-t pt-3 flex justify-between font-semibold text-base">
              <span>Total</span>
              <span>₹{Number(order.total_amount).toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* PAYMENT */}
        <div className="bg-white rounded-2xl shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Payment</h2>

          {payments.map((pay) => (
            <div key={pay.id} className="text-sm space-y-1">
              <p>Amount: ₹{pay.amount}</p>
              <p>Status: {pay.status}</p>
              <p className="text-gray-400 text-xs break-all">
                {pay.razorpay_payment_id}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  </div>
);
}