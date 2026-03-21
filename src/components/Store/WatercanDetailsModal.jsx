import React, { useEffect, useState } from "react";
import { fetchWatercanById } from "../../api/WatercanApi";

const WatercanDetailsModal = ({ id, onClose }) => {
  const [data, setData] = useState(null);

 
  const getDetails = async () => {
    try {
      const res = await fetchWatercanById(id);
      setData(res);
    } catch (err) {
      console.error(err);
    }
  };

   useEffect(() => {
    if (id) getDetails();
  }, [id]);

  if (!data) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/30">
        <p className="bg-white p-6 rounded-xl">Loading...</p>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl p-6 w-full max-w-md shadow-lg">
        <h2 className="text-lg font-semibold mb-4">
          Watercan Details
        </h2>

        <div className="space-y-3 text-sm">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Litres:</b> {data.litres} L</p>
          <p><b>Price:</b> ₹ {data.price}</p>
          <p><b>Description:</b> {data.description || "—"}</p>

          <div>
            <b>Image:</b><br />
            {data.image ? (
              <img
                src={data.image}
                alt={data.name}
                className="w-24 h-24 mt-2 rounded-lg object-cover"
              />
            ) : (
              <span className="text-gray-400">No Image</span>
            )}
          </div>
        </div>

        <div className="mt-5 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm bg-gray-100 rounded-lg hover:bg-gray-200"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default WatercanDetailsModal;