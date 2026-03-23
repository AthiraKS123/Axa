import React, { useEffect, useMemo, useState } from "react";
import { fetchAllWatercans } from "../../api/WatercanApi";
import WatercanDetailsModal from "./WatercanDetailsModal";
import CreateWatercan from "./CreateWatercan ";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

const AllWatercans = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedId, setSelectedId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const res = await fetchAllWatercans();
      setData(res.results || res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Search filter
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      (item.name || "").toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // ✅ Columns
  const columns = useMemo(
    () => [
      {
        header: "#",
        cell: ({ row }) => row.index + 1,
      },
      {
        header: "Name",
        accessorKey: "name",
      },
      {
        header: "Litres",
        cell: ({ row }) => `${row.original.litres} L`,
      },
      {
        header: "Price",
        cell: ({ row }) => `₹ ${row.original.price}`,
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div className="flex items-center justify-center gap-2 w-full">
              <button
                onClick={() => setSelectedId(item.id)}
                className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-md hover:bg-green-100"
              >
                View
              </button>

              <button
                onClick={() => setEditData(item)}
                className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100"
              >
                Edit
              </button>

              <button className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-md hover:bg-red-100">
                Delete
              </button>
            </div>
          );
        },
      },
    ],
    [],
  );

  const table = useReactTable({
    data: filteredData,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  if (loading) {
    return (
      <div className="flex justify-center mt-20 text-gray-500">
        Loading watercans...
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Watercans</h2>

        <div className="flex gap-3">
          <input
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => setShowCreate(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700"
          >
            + Add Watercan
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        {/* <table className="w-full border-separate border-spacing-y-2"> */}
        <table className="w-full">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className={`px-6 py-3 text-xs text-gray-400 uppercase cursor-pointer
    ${header.column.columnDef.header === "Actions" ? "text-center" : "text-left"}
  `}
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

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="bg-gray-50 hover:bg-gray-100 transition rounded-xl"
              >
                {row.getVisibleCells().map((cell, i) => (
                  <td
                    key={cell.id}
                    className={`px-6 py-4 text-sm
    ${i === 0 ? "rounded-l-xl" : ""}
    ${i === row.getVisibleCells().length - 1 ? "rounded-r-xl" : ""}
    ${cell.column.columnDef.header === "Actions" ? "text-center" : ""}
  `}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}

            {table.getRowModel().rows.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-6 text-gray-400">
                  No watercans found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modals */}
      {selectedId && (
        <WatercanDetailsModal
          id={selectedId}
          onClose={() => setSelectedId(null)}
        />
      )}

      {editData && (
        <CreateWatercan
          editData={editData}
          onClose={() => setEditData(null)}
          onSuccess={loadData}
        />
      )}

      {showCreate && (
        <CreateWatercan
          onClose={() => setShowCreate(false)}
          onSuccess={loadData}
        />
      )}
    </div>
  );
};

export default AllWatercans;
