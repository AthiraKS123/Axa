import React, { useEffect, useState } from "react";
import { fetchAllWatercans } from "../../api/WatercanApi";
import WatercanDetailsModal from "./WatercanDetailsModal";
import CreateWatercan from "./CreateWatercan ";

const AllWatercans = () => {
  const [watercans, setWatercans] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);

  const [editData, setEditData] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  useEffect(() => {
    getWatercans();
  }, []);

  useEffect(() => {
    handleSearch(search);
  }, [search, watercans]);

  const getWatercans = async () => {
    try {
      const data = await fetchAllWatercans();
      const finalData = data.results || data;

      setWatercans(finalData);
      setFilteredData(finalData);
    } catch (error) {
      console.error("Error fetching watercans:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ SEARCH FILTER
  const handleSearch = (value) => {
    setSearch(value);

    const filtered = watercans.filter((item) =>
      (item.name || "").toLowerCase().includes(value.toLowerCase()),
    );

    setFilteredData(filtered);
  };

  if (loading) {
    return <p className="p-6">Loading watercans...</p>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold text-gray-800">Watercans</h2>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search watercans..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="border border-gray-200 px-4 py-2 rounded-xl text-sm w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={() => setShowCreate(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-700 transition"
          >
            + Add Watercan
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <table className="w-full text-sm">
          {/* Header */}
          <thead>
            <tr className="text-gray-500 text-xs uppercase">
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Litres</th>
              <th className="p-3 text-left">Price</th>
              {/* <th className="p-3 text-left">Description</th> */}
              {/* <th className="p-3 text-left">Image</th> */}
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="space-y-3">
            {filteredData.length > 0 ? (
              filteredData.map((item, index) => (
                <tr
                  key={item.id}
                  className="bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition"
                >
                  <td className="p-3">{index + 1}</td>

                  <td className="p-3 font-medium text-gray-800">{item.name}</td>

                  <td className="p-3 text-gray-600">{item.litres} L</td>

                  <td className="p-3 font-medium text-gray-800">
                    ₹ {item.price}
                  </td>

                  {/* <td className="p-3 text-gray-500">
                    {item.description || "—"}
                  </td> */}

                  {/* <td className="p-3">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ) : (
                      <span className="text-gray-400 text-xs">No Image</span>
                    )}
                  </td> */}

                  {/* Actions */}
                  <td className="p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => setSelectedId(item.id)}
                        className="px-3 py-1 text-xs font-medium bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition"
                      >
                        View
                      </button>
                      <button
                        onClick={() => setEditData(item)}
                        className="px-3 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                      >
                        Edit
                      </button>
                      <button className="px-3 py-1 text-xs font-medium bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-400">
                  No watercans found
                </td>
              </tr>
            )}
          </tbody>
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
              onSuccess={getWatercans}
            />
          )}
          {showCreate && (
            <CreateWatercan
              onClose={() => setShowCreate(false)}
              onSuccess={getWatercans}
            />
          )}
        </table>
      </div>
    </div>
  );
};

export default AllWatercans;
