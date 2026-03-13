import { useEffect, useState } from "react";
import {
  fetchAllDrivers,
  deleteDriver,
  updateDriverStatus,
} from "../../api/DriversApi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const AllDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // const handleDelete = async (driverId) => {
  //   const result = await Swal.fire({
  //     title: "Delete Driver?",
  //     text: "This action cannot be undone.",
  //     icon: "warning",
  //     showCancelButton: true,
  //     confirmButtonColor: "#ef4444",
  //     cancelButtonColor: "#6b7280",
  //     confirmButtonText: "Yes, delete",
  //     cancelButtonText: "Cancel",
  //   });

  //   if (!result.isConfirmed) return;

  //   try {
  //     await deleteDriver(driverId);

  //     setDrivers((prev) => prev.filter((driver) => driver.id !== driverId));

  //     Swal.fire({
  //       icon: "success",
  //       title: "Deleted!",
  //       text: "Driver deleted successfully",
  //       timer: 1500,
  //       showConfirmButton: false,
  //     });
  //   } catch (error) {
  //     console.error(error);

  //     Swal.fire({
  //       icon: "error",
  //       title: "Error",
  //       text: "Failed to delete driver",
  //     });
  //   }
  // };

  const toggleStatus = async (driverId, currentStatus) => {
    try {
      const newStatus = !currentStatus;

      await updateDriverStatus(driverId, newStatus);

      setDrivers((prev) =>
        prev.map((driver) =>
          driver.id === driverId ? { ...driver, is_active: newStatus } : driver,
        ),
      );

      Swal.fire({
        icon: "success",
        title: "Updated",
        text: `Driver ${newStatus ? "enabled" : "disabled"} successfully`,
        timer: 1200,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);

      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to update driver status",
      });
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
      driver.area.toLowerCase().includes(search.toLowerCase()),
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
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

                <td className="px-6 py-4 flex items-center gap-2">
                  {" "}
                  <button
                    className="bg-blue-500 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-blue-700 transition"
                    onClick={() => navigate(`/drivers/${driver.id}`)}
                  >
                    View
                  </button>
                  <button
                    className={`px-3 py-1 rounded-md text-xs font-medium text-white transition ${
                      driver.is_active
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                    onClick={() => toggleStatus(driver.id, driver.is_active)}
                  >
                    {driver.is_active ? "Disable" : "Enable"}
                  </button>
                  {/* <button
                    className="m-1 bg-green-500 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-green-700 transition"
                    onClick={() => navigate(`/drivers/${driver.id}/edit`)}
                  >
                    Edit
                  </button> */}
                  {/* <button
                    className="ml-1 bg-red-500 text-white px-3 py-1 rounded-md text-xs font-medium hover:bg-red-700 transition"
                    onClick={() => handleDelete(driver.id)}
                  >
                    Delete
                  </button> */}
                  {/* <td className="px-6 py-4"> */}
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      driver.is_active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {driver.is_active ? "Active" : "Inactive"}
                  </span>
                  {/* </td> */}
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
