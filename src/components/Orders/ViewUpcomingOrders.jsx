import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchOrderDetails } from "../../api/OrdersApi";

export default function ViewUpcomingOrders() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrderDetails(orderId).then((res) => {
      setOrder(res);
      setLoading(false);
    });
  }, [orderId]);

  if (loading) {
    return <div className="p-6 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-4">
      {/* Title */}
      <h2 className="text-center text-indigo-600 font-semibold mb-4">
        Order Details - #{order.id}
      </h2>

      {/* Map */}
      <div className="bg-white rounded-xl shadow mb-5 overflow-hidden">
        <iframe
          title="map"
          src={`https://maps.google.com/maps?q=${order.latitude},${order.longitude}&z=15&output=embed`}
          className="w-full h-64"
        />
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-xl shadow p-6 space-y-8">
        {/* Customer Details */}
        <Section title="Customer Details">
          <Grid>
            <Field label="Customer Name" value={order.customer_name} />
            <Field label="Customer Phone" value={order.customer_phone} />
            <Field label="Order Type" value={order.order_type} />
          </Grid>
        </Section>

        {/* Order Details */}
        <Section title="Order Details">
          <Grid>
            <Field label="Can Type" value={order.can_name} />
            <Field label="Quantity" value={order.quantity} />
            <Field label="Scheduled Date" value={order.scheduled_date} />
          </Grid>
        </Section>

        {/* Delivery Details */}
        <Section title="Delivery Details">
          <Grid>
            <Field label="Delivery Address" value={order.delivery_address} />
            <Field label="Latitude" value={order.latitude} />
            <Field label="Longitude" value={order.longitude} />
          </Grid>
        </Section>

        {/* Payment Details */}
        <Section title="Payment Details">
          <Grid cols={2}>
            <Field label="Total Amount" value={`₹${order.total_amount}`} />
            <Field label="Status" value={order.status} />
          </Grid>
        </Section>

 {/* Action Buttons */}
<div className="flex justify-center gap-6 pt-4">
  <a
    href={`tel:${order.customer_phone}`}
    className="px-8 py-2 rounded-md text-sm font-medium
               bg-indigo-500 hover:bg-indigo-600 text-white"
  >
    Contact Driver
  </a>

  <a
    href={`tel:${order.customer_phone}`}
    className="px-8 py-2 rounded-md text-sm font-medium
               bg-indigo-500 hover:bg-indigo-600 text-white"
  >
    Contact Customer
  </a>
</div>


      </div>
    </div>
  );
}

/* ---------- UI Helpers (matches screenshot) ---------- */

const Section = ({ title, children }) => (
  <section>
    <h3 className="font-semibold mb-4">{title}</h3>
    {children}
  </section>
);

const Grid = ({ children, cols = 3 }) => (
  <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4`}>
    {children}
  </div>
);

const Field = ({ label, value }) => (
  <div>
    <label className="block text-sm text-gray-500 mb-1">{label}</label>
    <input
      disabled
      value={value || "-"}
      className="w-full rounded-md border border-gray-300 bg-gray-50 px-3 py-2 text-sm"
    />
  </div>
);
