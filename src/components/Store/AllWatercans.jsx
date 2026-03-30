// import React, { useEffect, useMemo, useState } from "react";
// import { fetchAllWatercans, deleteWatercan } from "../../api/WatercanApi";
// import WatercanDetailsModal from "./WatercanDetailsModal";
// import CreateWatercan from "./CreateWatercan ";

// import {
//   useReactTable,
//   getCoreRowModel,
//   getSortedRowModel,
//   flexRender,
// } from "@tanstack/react-table";
// import Swal from "sweetalert2";

// const AllWatercans = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");
//   const [sorting, setSorting] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const [selectedId, setSelectedId] = useState(null);
//   const [editData, setEditData] = useState(null);
//   const [showCreate, setShowCreate] = useState(false);

//   useEffect(() => {
//     loadData();
//   }, []);

//   const loadData = async () => {
//     try {
//       const res = await fetchAllWatercans();
//       setData(res.results || res);
//     } catch (err) {
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//  const handleDelete = async (id) => {
//   const confirm = await Swal.fire({
//     title: "Are you sure?",
//     text: "This watercan will be permanently deleted!",
//     icon: "warning",
//     showCancelButton: true,
//     confirmButtonColor: "#ef4444",
//     cancelButtonColor: "#6b7280",
//     confirmButtonText: "Yes, delete it!",
//   });

//   if (confirm.isConfirmed) {
//     try {
//       await deleteWatercan(id);

//       // ✅ REMOVE FROM UI IMMEDIATELY (no refresh needed)
//       setData((prev) => prev.filter((item) => item.id !== id));

//       Swal.fire("Deleted!", "Watercan has been deleted.", "success");
//     } catch (error) {
//       console.error(error);
//       Swal.fire("Error!", "Failed to delete watercan.", "error");
//     }
//   }
// };

//   // ✅ Search filter
//   const filteredData = useMemo(() => {
//     return data.filter((item) =>
//       (item.name || "").toLowerCase().includes(search.toLowerCase()),
//     );
//   }, [data, search]);

//   // ✅ Columns
//   const columns = useMemo(
//     () => [
//       {
//         header: "#",
//         cell: ({ row }) => row.index + 1,
//       },
//       {
//         header: "Name",
//         accessorKey: "name",
//       },
//       {
//         header: "Litres",
//         cell: ({ row }) => `${row.original.litres} L`,
//       },
//       {
//         header: "Price",
//         cell: ({ row }) => `₹ ${row.original.price}`,
//       },
//       {
//         header: "Actions",
//         cell: ({ row }) => {
//           const item = row.original;

//           return (
//             <div className="flex items-center justify-center gap-2 w-full">
//               <button
//                 onClick={() => setSelectedId(item.id)}
//                 className="px-3 py-1 text-xs bg-green-50 text-green-600 rounded-md hover:bg-green-100"
//               >
//                 View
//               </button>

//               <button
//                 onClick={() => setEditData(item)}
//                 className="px-3 py-1 text-xs bg-blue-50 text-blue-600 rounded-md hover:bg-blue-100"
//               >
//                 Edit
//               </button>

//               <button
//                 onClick={() => handleDelete(item.id)}
//                 className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-md hover:bg-red-100"
//               >
//                 Delete
//               </button>
//             </div>
//           );
//         },
//       },
//     ],
//     [],
//   );

//   const table = useReactTable({
//     data: filteredData,
//     columns,
//     state: { sorting },
//     onSortingChange: setSorting,
//     getCoreRowModel: getCoreRowModel(),
//     getSortedRowModel: getSortedRowModel(),
//   });

//   if (loading) {
//     return (
//       <div className="flex justify-center mt-20 text-gray-500">
//         Loading watercans...
//       </div>
//     );
//   }

//   return (
//     <div className="p-6">
//       {/* Header */}
//       <div className="flex justify-between items-center mb-6">
//         <h2 className="text-2xl font-semibold text-gray-800">Watercans</h2>

//         <div className="flex gap-3">
//           <input
//             placeholder="Search..."
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             className="px-4 py-2 border rounded-xl text-sm focus:ring-2 focus:ring-blue-500"
//           />

//           <button
//             onClick={() => setShowCreate(true)}
//             className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700"
//           >
//             + Add Watercan
//           </button>
//         </div>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-2xl shadow-sm p-4">
//         {/* <table className="w-full border-separate border-spacing-y-2"> */}
//         <table className="w-full">
//           <thead>
//             {table.getHeaderGroups().map((hg) => (
//               <tr key={hg.id}>
//                 {hg.headers.map((header) => (
//                   <th
//                     key={header.id}
//                     onClick={header.column.getToggleSortingHandler()}
//                     className={`px-6 py-3 text-xs text-gray-400 uppercase cursor-pointer
//     ${header.column.columnDef.header === "Actions" ? "text-center" : "text-left"}
//   `}
//                   >
//                     {flexRender(
//                       header.column.columnDef.header,
//                       header.getContext(),
//                     )}
//                   </th>
//                 ))}
//               </tr>
//             ))}
//           </thead>

//           <tbody>
//             {table.getRowModel().rows.map((row) => (
//               <tr
//                 key={row.id}
//                 className="bg-gray-50 hover:bg-gray-100 transition rounded-xl"
//               >
//                 {row.getVisibleCells().map((cell, i) => (
//                   <td
//                     key={cell.id}
//                     className={`px-6 py-4 text-sm
//     ${i === 0 ? "rounded-l-xl" : ""}
//     ${i === row.getVisibleCells().length - 1 ? "rounded-r-xl" : ""}
//     ${cell.column.columnDef.header === "Actions" ? "text-center" : ""}
//   `}
//                   >
//                     {flexRender(cell.column.columnDef.cell, cell.getContext())}
//                   </td>
//                 ))}
//               </tr>
//             ))}

//             {table.getRowModel().rows.length === 0 && (
//               <tr>
//                 <td colSpan={5} className="text-center py-6 text-gray-400">
//                   No watercans found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Modals */}
//       {selectedId && (
//         <WatercanDetailsModal
//           id={selectedId}
//           onClose={() => setSelectedId(null)}
//         />
//       )}

//       {editData && (
//         <CreateWatercan
//           editData={editData}
//           onClose={() => setEditData(null)}
//           onSuccess={loadData}
//         />
//       )}

//       {showCreate && (
//         <CreateWatercan
//           onClose={() => setShowCreate(false)}
//           onSuccess={loadData}
//         />
//       )}
//     </div>
//   );
// };

// export default AllWatercans;

import React, { useEffect, useMemo, useState } from "react";
import { fetchAllWatercans, deleteWatercan } from "../../api/WatercanApi";
import WatercanDetailsModal from "./WatercanDetailsModal";
import CreateWatercan from "./CreateWatercan ";

import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

import Swal from "sweetalert2";

const AllWatercans = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [sorting, setSorting] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedId, setSelectedId] = useState(null);
  const [editData, setEditData] = useState(null);
  const [showCreate, setShowCreate] = useState(false);

  // ✅ Pagination
  const [pageIndex, setPageIndex] = useState(0);
  const pageSize = 5;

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

  // ✅ DELETE
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This watercan will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        await deleteWatercan(id);

        setData((prev) => {
          const updated = prev.filter((item) => item.id !== id);

          // ✅ Fix page if last item deleted
          if (pageIndex > 0 && updated.length <= pageIndex * pageSize) {
            setPageIndex((prev) => prev - 1);
          }

          return updated;
        });

        Swal.fire("Deleted!", "Watercan has been deleted.", "success");
      } catch (error) {
        console.error(error);
        Swal.fire("Error!", "Failed to delete watercan.", "error");
      }
    }
  };

  // ✅ Search
  const filteredData = useMemo(() => {
    return data.filter((item) =>
      (item.name || "").toLowerCase().includes(search.toLowerCase()),
    );
  }, [data, search]);

  // ✅ Pagination slice
  const paginatedData = useMemo(() => {
    const start = pageIndex * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, pageIndex]);

  // ✅ Columns
  const columns = useMemo(
    () => [
      {
        header: "#",
        cell: ({ row }) => pageIndex * pageSize + row.index + 1,
      },
      {
        header: "Image",
        cell: ({ row }) =>
          row.original.image ? (
            <img
              src={row.original.image}
              alt={row.original.name}
              className="w-10 h-10 rounded-lg object-cover border"
            />
          ) : (
            <span className="text-gray-300">—</span>
          ),
      },
      {
        header: "Name",
        accessorKey: "name",
      },
      // {
      //   header: "Category",
      //   cell: ({ row }) => (
      //     <span className="px-2 py-1 text-xs bg-purple-50 text-purple-600 rounded-full capitalize">
      //       {row.original.category_name || "—"}
      //     </span>
      //   ),
      // },
      {
        header: "Litres",
        cell: ({ row }) => `${row.original.litres} L`,
      },
      {
        header: "Price",
        cell: ({ row }) => `₹ ${row.original.price}`,
      },
      // {
      //   header: "GST",
      //   cell: ({ row }) => `₹ ${row.original.gst || "0"}`,
      // },
      // {
      //   header: "Delivery",
      //   cell: ({ row }) => (
      //     <div className="text-xs">
      //       <div>Charge: ₹ {row.original.delivery_charge || "0"}</div>
      //       <div className="text-gray-400">GST: ₹ {row.original.delivery_gst || "0"}</div>
      //     </div>
      //   ),
      // },
      // {
      //   header: "Commission",
      //   cell: ({ row }) => `₹ ${row.original.driver_commission || "0"}`,
      // },
      {
        header: "Status",
        cell: ({ row }) => (
          <span
            className={`px-2 py-1 text-xs rounded-full font-medium ${
              row.original.is_active
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-500"
            }`}
          >
            {row.original.is_active ? "Active" : "Inactive"}
          </span>
        ),
      },
      {
        header: "Actions",
        cell: ({ row }) => {
          const item = row.original;

          return (
            <div className="flex items-center justify-center gap-2">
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

              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 text-xs bg-red-50 text-red-600 rounded-md hover:bg-red-100"
              >
                Delete
              </button>
            </div>
          );
        },
      },
    ],
    [pageIndex],
  );

  const table = useReactTable({
    data: paginatedData,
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
            onChange={(e) => {
              setSearch(e.target.value);
              setPageIndex(0); // reset page on search
            }}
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
      <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">
        <table className="w-full text-sm min-w-[900px]">
          <thead className="bg-gray-50 text-gray-500">
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    className={`px-6 py-3 font-medium cursor-pointer
                      ${
                        header.column.columnDef.header === "Actions"
                          ? "text-center"
                          : "text-left"
                      }`}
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
            {table.getRowModel().rows.map((row, idx) => (
              <tr
                key={row.id}
                className={`hover:bg-gray-50 transition ${
                  idx % 2 === 0 ? "bg-white" : "bg-gray-50"
                }`}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className={`px-6 py-4 ${
                      cell.column.columnDef.header === "Actions"
                        ? "text-center"
                        : ""
                    }`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}

            {paginatedData.length === 0 && (
              <tr>
                <td colSpan={11} className="text-center py-10 text-gray-400">
                  No watercans found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col items-center justify-center mt-6 gap-3">
        {/* Page Info */}
        <span className="text-sm text-gray-500">
          Showing{" "}
          <span className="font-medium">
            {filteredData.length === 0 ? 0 : pageIndex * pageSize + 1}
          </span>{" "}
          to{" "}
          <span className="font-medium">
            {Math.min((pageIndex + 1) * pageSize, filteredData.length)}
          </span>{" "}
          of <span className="font-medium">{filteredData.length}</span> results
        </span>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPageIndex((prev) => Math.max(prev - 1, 0))}
            disabled={pageIndex === 0}
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-md disabled:opacity-40"
          >
            Prev
          </button>

          <span className="px-3 py-1.5 text-sm bg-gray-200 rounded-md font-medium">
            {pageIndex + 1}
          </span>

          <button
            onClick={() =>
              setPageIndex((prev) =>
                prev + 1 < Math.ceil(filteredData.length / pageSize)
                  ? prev + 1
                  : prev,
              )
            }
            disabled={
              pageIndex + 1 >= Math.ceil(filteredData.length / pageSize)
            }
            className="px-3 py-1.5 text-sm bg-gray-100 hover:bg-gray-200 rounded-md disabled:opacity-40"
          >
            Next
          </button>
        </div>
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
