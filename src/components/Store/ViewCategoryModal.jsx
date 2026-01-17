const ViewCategoryModal = ({ category, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Category Details
        </h2>

        <div className="space-y-3 text-sm">
          <div>
            <span className="font-semibold text-gray-600">
              Category ID:
            </span>
            <span className="ml-2">#{category.id}</span>
          </div>

          <div>
            <span className="font-semibold text-gray-600">
              Name:
            </span>
            <span className="ml-2">{category.name}</span>
          </div>

          <div>
            <span className="font-semibold text-gray-600">
              Description:
            </span>
            <p className="mt-1 text-gray-700">
              {category.description || "-"}
            </p>
          </div>

          <div>
            <span className="font-semibold text-gray-600">
              Status:
            </span>
            <span
              className={`ml-2 px-2 py-1 rounded-full text-xs font-semibold ${
                category.is_active
                  ? "bg-green-100 text-green-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {category.is_active ? "Active" : "Inactive"}
            </span>
          </div>

          <div>
            <span className="font-semibold text-gray-600">
              Created At:
            </span>
            <span className="ml-2">
              {new Date(category.created_at).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="mt-6 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewCategoryModal;
