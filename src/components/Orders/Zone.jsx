import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchZones } from "../../api/OrdersApi";

const Zone = () => {
  const [zones, setZones] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const loadZones = async () => {
      try {
        const data = await fetchZones();
        setZones(data.results);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadZones();
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Zones</h2>
          <p className="text-sm text-gray-500">
            Manage your delivery zones
          </p>
        </div>

        {/* Table Container */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          
          <table className="w-full text-sm border-separate border-spacing-y-2">
            
            {/* Head */}
            <thead className="text-gray-400 text-xs uppercase tracking-wide">
              <tr>
                <th className="px-6 py-3 text-left">Zone</th>
                <th className="px-6 py-3 text-left">Created</th>
                <th className="px-6 py-3 text-right">Action</th>
              </tr>
            </thead>

            {/* Body */}
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="3" className="text-center py-12 text-gray-400">
                    Loading...
                  </td>
                </tr>
              ) : zones.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-12 text-gray-400">
                    No zones found
                  </td>
                </tr>
              ) : (
                zones.map((zone) => (
                  <tr
                    key={zone.id}
                    className="bg-white hover:bg-gray-50 transition rounded-lg"
                  >
                    {/* Zone */}
                    <td className="px-6 py-4 rounded-l-lg">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center text-sm font-semibold text-gray-600">
                          {zone.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">
                            {zone.name}
                          </p>
                          <p className="text-xs text-gray-400">
                            ID: {zone.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Created */}
                    <td className="px-6 py-4 text-gray-600">
                      {new Date(zone.created_at).toLocaleString()}
                    </td>

                    {/* Action */}
                    <td className="px-6 py-4 text-right rounded-r-lg">
                      <button
                        onClick={() => navigate(`/orders/zones/${zone.id}`)}
                        className="px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-md transition"
                      >
                        View →
                      </button>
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

export default Zone;