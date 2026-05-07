// import { useState } from "react";
// import { addNewCategory } from "../../api/CategoryApi";

// const AddCategoryModal = ({ onClose, onSuccess }) => {
//   const [name, setName] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");

//     if (!name.trim()) {
//       setError("Category name is required");
//       return;
//     }

//     try {
//       setLoading(true);

//       const payload = {
//         name: name.trim(),
//       };

//       console.log("ADD CATEGORY PAYLOAD:", payload);

//       const response = await addNewCategory(payload);

//       onSuccess(response);
//       onClose();
//     } catch (err) {
//       console.error("Failed to add category", err);
//       setError("Failed to add category");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//       <div className="bg-white rounded-xl w-full max-w-md p-6">
//         <h2 className="text-lg font-semibold mb-4">Add Category</h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input
//             type="text"
//             placeholder="Category Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full border px-4 py-2 rounded-md text-sm"
//           />

//           {error && <p className="text-sm text-red-500">{error}</p>}

//           <div className="flex justify-end gap-2 pt-4">
//             <button
//               type="button"
//               onClick={onClose}
//               className="px-4 py-2 text-sm border rounded-md"
//             >
//               Cancel
//             </button>

//             <button
//               type="submit"
//               disabled={loading}
//               className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
//             >
//               {loading ? "Saving..." : "Save"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddCategoryModal;



import { useEffect, useState } from "react";
import { addNewCategory, updateCategory } from "../../api/CategoryApi";

const AddCategoryModal = ({ onClose, onSuccess, editData }) => {
  const isEdit = !!editData;

  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ✅ Prefill when editing
  useEffect(() => {
    if (editData) {
      setName(editData.name || "");
    }
  }, [editData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    try {
      setLoading(true);

      const payload = { name: name.trim() };

      let response;

      if (isEdit) {
        // ✅ UPDATE
        response = await updateCategory(editData.id, payload);
      } else {
        // ✅ CREATE
        response = await addNewCategory(payload);
      }

onSuccess(response?.data || response);      onClose();
    } catch (err) {
      console.error("Error:", err);
      setError(isEdit ? "Failed to update category" : "Failed to add category");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <h2 className="text-lg font-semibold mb-4">
          {isEdit ? "Edit Category" : "Add Category"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border px-4 py-2 rounded-md text-sm"
          />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <div className="flex justify-end gap-2 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm border rounded-md"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              {loading ? "Saving..." : isEdit ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCategoryModal;