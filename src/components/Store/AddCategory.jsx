import { useEffect, useState } from "react";
import { fetchAllCategories } from "../../api/CategoryApi";
import { deleteCategory } from "../../api/CategoryApi";

import AddCategoryModal from "./AddCategoryModal";
import { fetchCategoryById } from "../../api/CategoryApi";
import ViewCategoryModal from "./ViewCategoryModal";

const AllCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editCategory, setEditCategory] = useState(null);

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const [viewCategory, setViewCategory] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);

  const handleView = async (categoryId) => {
    try {
      setViewLoading(true);
      const data = await fetchCategoryById(categoryId);
      setViewCategory(data);
    } catch (error) {
      console.error(error);
      alert("Failed to load category details");
    } finally {
      setViewLoading(false);
    }
  };

  const handleDelete = async (categoryId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?",
    );

    if (!confirmDelete) return;

    try {
      await deleteCategory(categoryId);

      // Update UI immediately
      setCategories((prev) => prev.filter((cat) => cat.id !== categoryId));

      alert("Category deleted successfully");
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete category");
    }
  };

  useEffect(() => {
    const loadCategories = async () => {
      try {
        setLoading(true);
        const data = await fetchAllCategories();

        const normalized = Array.isArray(data)
          ? data
          : Array.isArray(data?.results)
            ? data.results
            : [];

        setCategories(normalized);
      } catch (err) {
        console.error(err);
        setError("Failed to load categories");
      } finally {
        setLoading(false);
      }
    };

    loadCategories();
  }, []);

  const filteredCategories = categories.filter((cat) =>
    cat.name?.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <div className="text-center text-gray-500 mt-10">Loading...</div>;
  }

  if (error) {
    return <div className="text-center text-red-500 mt-10">{error}</div>;
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Categories</h1>

        <div className="flex gap-2 flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Search categories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            + Add New Category
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
         <thead className="bg-gray-50">
  <tr>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
      Sl No
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
      Category ID
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
      Name
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
      Created
    </th>
    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
      Updated
    </th>
    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500">
      Status
    </th>
    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500">
      Actions
    </th>
  </tr>
</thead>

<tbody className="divide-y divide-gray-100">
  {filteredCategories.map((cat, index) => (
    <tr key={cat.id} className="hover:bg-gray-50 transition">
      <td className="px-6 py-4 text-sm">{index + 1}</td>

      <td className="px-6 py-4 text-sm text-gray-600">
        #{cat.id}
      </td>

      <td className="px-6 py-4 text-sm font-medium text-gray-800">
        {cat.name}
      </td>

      {/* CREATED */}
      <td className="px-6 py-4 text-sm text-gray-500">
        {cat.created_at
          ? new Date(cat.created_at).toLocaleDateString()
          : "-"}
      </td>

      {/* UPDATED */}
      <td className="px-6 py-4 text-sm text-gray-500">
        {cat.updated_at
          ? new Date(cat.updated_at).toLocaleDateString()
          : "-"}
      </td>

      {/* STATUS */}
      <td className="px-6 py-4 text-center">
        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${
            cat.is_active
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {cat.is_active ? "Active" : "Inactive"}
        </span>
      </td>

      {/* ACTIONS */}
      <td className="px-6 py-4 text-center">
        <button
          onClick={() => setEditCategory(cat)}
          className="mr-2 px-3 py-1 border border-blue-500 text-blue-600 rounded-full text-xs hover:bg-blue-50"
        >
          Edit
        </button>

        <button
          onClick={() => handleDelete(cat.id)}
          className="px-3 py-1 border border-red-500 text-red-600 rounded-full text-xs hover:bg-red-50"
        >
          Delete
        </button>
      </td>
    </tr>
  ))}

  {filteredCategories.length === 0 && (
    <tr>
      <td colSpan={7} className="text-center py-6 text-gray-500">
        No categories found
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>

      {/* Add Category Modal */}
      {showModal && (
        <AddCategoryModal
          onClose={() => setShowModal(false)}
          onSuccess={(newCategory) => {
            setCategories((prev) => [newCategory, ...prev]);
            setShowModal(false);
          }}
        />
      )}
      {viewCategory && (
        <ViewCategoryModal
          category={viewCategory}
          onClose={() => setViewCategory(null)}
        />
      )}
      {(showModal || editCategory) && (
  <AddCategoryModal
    editData={editCategory}
    onClose={() => {
      setShowModal(false);
      setEditCategory(null);
    }}
    onSuccess={(updatedCategory) => {
      if (editCategory) {
        // ✅ Update in list
        setCategories((prev) =>
          prev.map((cat) =>
            cat.id === updatedCategory.id ? updatedCategory : cat
          )
        );
      } else {
        // ✅ Add new
        setCategories((prev) => [updatedCategory, ...prev]);
      }

      setShowModal(false);
      setEditCategory(null);
    }}
  />
)}
    </div>

  );
};

export default AllCategories;
