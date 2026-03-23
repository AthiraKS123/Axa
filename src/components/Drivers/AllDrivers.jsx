import { useEffect, useMemo, useState } from "react";
import { fetchAllDrivers, updateDriverStatus } from "../../api/DriversApi";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import {
  useReactTable,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";
import DriverDetailsModal from "./DriverDetails";

const AllDrivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState([]);
  const [selectedDriver, setSelectedDriver] = useState(null);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [isFetching, setIsFetching] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // ✅ Toggle Status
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
        if (page === 1 && !debouncedSearch) {
          setLoading(true); // first load only
        } else {
          setIsFetching(true); // smooth loading for search/pagination
        }

        const data = await fetchAllDrivers(page, debouncedSearch);

        setDrivers(data.results || []);
        setTotalCount(data.count || 0);
        setNextPage(data.next);
        setPrevPage(data.previous);
      } catch (err) {
        setError("Failed to load drivers");
      } finally {
        setLoading(false);
        setIsFetching(false);
      }
    };

    loadDrivers();
  }, [page, debouncedSearch]);

  // const filteredDrivers = useMemo(() => {
  //   return drivers.filter(
  //     (driver) =>
  //       (driver.driver_name || driver.full_name || "")
  //         .toLowerCase()
  //         .includes(search.toLowerCase()) ||
  //       driver.driver_id?.toLowerCase().includes(search.toLowerCase()) ||
  //       driver.area?.toLowerCase().includes(search.toLowerCase()),
  //   );
  // }, [drivers, search]);

  // ✅ Columns
  const columns = useMemo(
    () => [
      {
        header: "Driver ID",
        accessorKey: "driver_id",
      },
      {
        header: "Name",
        accessorFn: (row) => row.driver_name || row.full_name,
      },
      {
        header: "Area",
        accessorKey: "area",
      },
      {
        header: "Phone",
        accessorKey: "phone_number",
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const driver = row.original;
          return (
            <div className="flex gap-2">
              <button
                className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-700"
                // onClick={() => navigate(`/drivers/${driver.id}`)}
                onClick={() => setSelectedDriver(driver.id)}
              >
                View
              </button>

              <button
                className={`px-3 py-1 rounded text-xs text-white ${
                  driver.is_active
                    ? "bg-red-500 hover:bg-red-600"
                    : "bg-green-500 hover:bg-green-600"
                }`}
                onClick={() => toggleStatus(driver.id, driver.is_active)}
              >
                {driver.is_active ? "Disable" : "Enable"}
              </button>
            </div>
          );
        },
      },
      {
        header: "Status",
        cell: ({ row }) => {
          const driver = row.original;
          return (
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                driver.is_active
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {driver.is_active ? "Active" : "Inactive"}
            </span>
          );
        },
      },
    ],
    [],
  );

  const table = useReactTable({
    data: drivers, // ✅ NOT filteredDrivers
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });



  if (error) {
    return <div className="text-red-500 text-center mt-10">{error}</div>;
  }


  if (loading) {
  return (
    <div className="flex items-center justify-center h-[70vh]">
      <div className="flex items-center gap-3 bg-white px-6 py-4 rounded-xl shadow">
        <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="text-sm font-medium text-gray-600">
          Loading drivers...
        </span>
      </div>
    </div>
  );
}
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">All Drivers</h1>

        <div className="flex gap-2 flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Search drivers..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1); // ✅ important
            }}
            className="px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
          />

          <button
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700"
            onClick={() => navigate("/drivers/create")}
          >
            + Create Driver
          </button>
        </div>
      </div>

      {/* Table */}
<div className="bg-white rounded-3xl shadow-sm p-4 relative">   
  {isFetching && (
  <div className="absolute inset-0 bg-white/60 flex items-center justify-center z-10 rounded-3xl">
    <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow">
      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
      <span className="text-xs text-gray-600">Updating...</span>
    </div>
  </div>
)}
       <table className="min-w-full border-separate border-spacing-y-2">
          {/* HEADER */}
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase cursor-pointer"
                  >
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext(),
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          {/* BODY */}
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="bg-gray-50 hover:bg-gray-100 transition rounded-xl shadow-sm"
              >
                {row.getVisibleCells().map((cell, index) => (
                  <td
                    key={cell.id}
                    className={`px-6 py-4 text-sm ${
                      index === 0 ? "rounded-l-xl" : ""
                    } ${
                      index === row.getVisibleCells().length - 1
                        ? "rounded-r-xl"
                        : ""
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}

            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-6 text-gray-400">
                  No drivers found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-6 px-2">
          <button
            onClick={() => setPage((prev) => prev - 1)}
            disabled={!prevPage}
            className="px-4 py-1.5 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 disabled:opacity-40"
          >
            ← Prev
          </button>

          <span className="text-sm text-gray-500">
            Page {page} of {Math.ceil(totalCount / 10)}
          </span>

          <button
            onClick={() => setPage((prev) => prev + 1)}
            disabled={!nextPage}
            className="px-4 py-1.5 bg-gray-100 rounded-lg text-sm hover:bg-gray-200 disabled:opacity-40"
          >
            Next →
          </button>
        </div>
      </div>
      {selectedDriver && (
        <DriverDetailsModal
          driverId={selectedDriver}
          onClose={() => setSelectedDriver(null)}
        />
      )}
    </div>
  );
};

export default AllDrivers;
