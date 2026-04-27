import { useEffect, useState, useMemo } from "react";
import { useParams } from "react-router-dom";
import {
  GoogleMap,
  LoadScript,
  Polygon,
  Marker,
} from "@react-google-maps/api";
import { fetchZoneOrders } from "../../api/OrdersApi";

const containerStyle = {
  width: "100%",
  height: "400px",
};

const ZoneView = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  // ✅ new states (fix)
  const [insideOrders, setInsideOrders] = useState([]);
  const [classifiedOrders, setClassifiedOrders] = useState([]);

  // fetch data
  useEffect(() => {
    const loadZoneDetails = async () => {
      try {
        const res = await fetchZoneOrders(id);
        setData(res);
      } catch (err) {
        console.error(err);
      }
    };

    loadZoneDetails();
  }, [id]);

  // center map
  const center = useMemo(() => {
    if (!data?.zone?.coordinates?.length) return { lat: 0, lng: 0 };
    return data.zone.coordinates[0];
  }, [data]);

  // ✅ FIXED filtering logic
  useEffect(() => {
    if (!mapLoaded || !data?.zone?.coordinates) return;

    const polygon = new window.google.maps.Polygon({
      paths: data.zone.coordinates,
    });

    const result = data.orders.map((order) => {
      const point = new window.google.maps.LatLng(
        order.latitude,
        order.longitude
      );

      const isInside =
        window.google.maps.geometry.poly.containsLocation(point, polygon);

      return { ...order, isInside };
    });

    setClassifiedOrders(result);
    setInsideOrders(result.filter((o) => o.isInside));

    console.log("ALL:", result);
    console.log("INSIDE:", result.filter((o) => o.isInside));
  }, [data, mapLoaded]);

  if (!data) return <p className="p-6 text-gray-500">Loading...</p>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div>
          <h2 className="text-2xl font-semibold text-gray-800">
            {data.zone.name}
          </h2>
          <p className="text-sm text-gray-500">
            Zone ID: {data.zone.id}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Inside Zone</p>
            <p className="text-xl font-semibold">
              {insideOrders.length}
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="text-xl font-semibold">
              {data.orders.length}
            </p>
          </div>
        </div>

        {/* Map */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <LoadScript
            googleMapsApiKey="AIzaSyDDNfCA7XMRtecEX2gOXN9f7qjWGWcAUBY"
            libraries={["geometry"]}
            onLoad={() => setMapLoaded(true)} // ✅ important
          >
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={center}
              zoom={10}
            >
              {/* Polygon */}
              <Polygon
                paths={data.zone.coordinates}
                options={{
                  fillColor: "#3b82f6",
                  fillOpacity: 0.2,
                  strokeColor: "#2563eb",
                  strokeWeight: 2,
                }}
              />

              {/* Markers */}
              {classifiedOrders.map((order) => (
                <Marker
                  key={order.id}
                  position={{
                    lat: order.latitude,
                    lng: order.longitude,
                  }}
                  icon={{
                    url: order.isInside
                      ? "http://maps.google.com/mapfiles/ms/icons/green-dot.png"
                      : "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
                  }}
                />
              ))}
            </GoogleMap>
          </LoadScript>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm border-separate border-spacing-y-2">
            <thead className="text-xs text-gray-400 uppercase">
              <tr>
                <th className="px-6 py-3 text-left">Customer</th>
                <th className="px-6 py-3 text-left">Address</th>
                <th className="px-6 py-3 text-left">Driver</th>
                <th className="px-6 py-3 text-right">Status</th>
              </tr>
            </thead>

            <tbody>
              {insideOrders.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-10 text-gray-400">
                    No orders inside this zone
                  </td>
                </tr>
              ) : (
                insideOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="bg-white hover:bg-gray-50 rounded-lg"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {order.user_name}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {order.address}
                    </td>

                    <td className="px-6 py-4 text-gray-600">
                      {order.driver_name || "Not Assigned"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <span className="px-3 py-1 text-xs rounded-full bg-green-100 text-green-600">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default ZoneView;