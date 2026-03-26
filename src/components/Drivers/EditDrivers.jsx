// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import axiosInstance from "../../api/axiosInstance";
// import { updateDriver } from "../../api/DriversApi";

// const EditDrivers = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     driver_name: "",
//     phone_number: "",
//     permanent_address: "",
//     area: "",
//   });

//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchDriver = async () => {
//       try {
//         const res = await axiosInstance.get(`/admin/drivers/${id}/`);

//         setFormData({
//           driver_name: res.data.driver_name || "",
//           phone_number: res.data.phone_number || "",
//           permanent_address: res.data.permanent_address || "",
//           area: res.data.area || "",
//         });
//       } catch (err) {
//         console.error(err);
//         setError("Failed to load driver");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchDriver();
//   }, [id]);

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);
//       await updateDriver(id, formData);
//       alert("Driver updated successfully");
//     navigate("/drivers"); // go back to list
//     } catch (err) {
//       console.error(err);
//       setError("Failed to update driver");
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center mt-20 text-gray-500">
//         Loading driver details...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 flex justify-center py-10">
//       <div className="w-full max-w-xl bg-white shadow-md rounded-xl p-8">

//         <h2 className="text-2xl font-semibold text-gray-800 mb-6">
//           Edit Driver
//         </h2>

//         {error && (
//           <p className="text-red-500 mb-4">{error}</p>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-5">

//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Driver Name
//             </label>
//             <input
//               name="driver_name"
//               value={formData.driver_name}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Phone Number
//             </label>
//             <input
//               name="phone_number"
//               value={formData.phone_number}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Area
//             </label>
//             <input
//               name="area"
//               value={formData.area}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
//             />
//           </div>

//           <div>
//             <label className="block text-sm text-gray-600 mb-1">
//               Permanent Address
//             </label>
//             <textarea
//               name="permanent_address"
//               value={formData.permanent_address}
//               onChange={handleChange}
//               rows="3"
//               className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
//             />
//           </div>

//           <div className="flex justify-end gap-3 pt-4">

//             <button
//               type="button"
//               onClick={() => navigate("/drivers")}
//               className="px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
//             >
//               {saving ? "Saving..." : "Update Driver"}
//             </button>

//           </div>

//         </form>
//       </div>
//     </div>
//   );
// };

// export default EditDrivers;