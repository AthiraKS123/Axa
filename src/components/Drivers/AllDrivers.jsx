import { useEffect, useState } from "react";
import { fetchAllDrivers, updateDriverStatus } from "../../api/DriversApi";
import { useNavigate } from "react-router-dom"; // <-- import

const AllDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const [driverStatus, setDriverStatus] = useState({});

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const data = await fetchAllDrivers();
        setDrivers(data.results);

        // Initialize status (all active by default)
        const statusMap = {};
        data.results.forEach((driver) => {
          statusMap[driver.id] = true; // true = Active, false = Inactive
        });
        setDriverStatus(statusMap);
      } catch (err) {
        console.error(err);
        setError("Failed to load drivers");
      } finally {
        setLoading(false);
      }
    };

    loadDrivers();
  }, []);

  const toggleStatus = async (driverId) => {
    try {
      const newStatus = !driverStatus[driverId]; // toggle
      // Call API
      await updateDriverStatus(driverId, newStatus);
      // Update UI
      setDriverStatus((prev) => ({
        ...prev,
        [driverId]: newStatus,
      }));
    } catch (err) {
      console.error("Failed to update status:", err);
      alert("Failed to update driver status");
    }
  };

  useEffect(() => {
    const loadDrivers = async () => {
      try {
        const data = await fetchAllDrivers();
        setDrivers(data.results);
      } catch (err) {
        console.error(err);
        setError("Failed to load drivers");
      } finally {
        setLoading(false);
      }
    };

    loadDrivers();
  }, []);

  // Filter drivers based on search input
  const filteredDrivers = drivers.filter(
    (driver) =>
      driver.driver_name.toLowerCase().includes(search.toLowerCase()) ||
      driver.driver_id.toLowerCase().includes(search.toLowerCase()) ||
      driver.area.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="text-gray-500 text-center mt-10">Loading drivers...</div>
    );
  }

  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }

  return (
    <div className="p-6">
      {/* Header with title, search, and create button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">All Drivers</h1>

        <div className="flex gap-2 flex-col sm:flex-row items-start sm:items-center">
          {/* Search input */}
          <input
            type="text"
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />

          {/* Create New Driver button */}
          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700 transition"
            onClick={() => navigate("/drivers/create")}
          >
            + Create New Driver
          </button>
        </div>
      </div>

      {/* Drivers table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Driver ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Area
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Phone
              </th>

              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-gray-100">
            {filteredDrivers.map((driver) => (
              <tr key={driver.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-sm text-gray-700">
                  {driver.driver_id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {driver.driver_name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {driver.area}
                </td>
                <td className="px-6 py-4 text-sm text-gray-700">
                  {driver.phone_number}
                </td>

                <td className="px-6 py-4">
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-blue-700 transition"
                    onClick={() => navigate(`/drivers/${driver.id}`)}
                  >
                    View
                  </button>
                  <button
                    className="m-1 bg-green-500 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-green-700 transition"
                    onClick={() => navigate(`/drivers/${driver.id}/edit`)}
                  >
                    Edit
                  </button>
                  <button
                    className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                      driverStatus[driver.id]
                        ? "bg-teal-500 hover:bg-teal-700 text-white"
                        : "bg-gray-300 hover:bg-gray-400 text-gray-800"
                    }`}
                    onClick={() => toggleStatus(driver.id)}
                  >
                    {driverStatus[driver.id] ? "Active" : "Inactive"}
                  </button>
                </td>
              </tr>
            ))}

            {filteredDrivers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-4 text-center text-gray-500">
                  No drivers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllDrivers;
