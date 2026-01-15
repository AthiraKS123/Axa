import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import axiosInstance from "../../api/axiosInstance";

const ViewProductModal = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await axiosInstance.get(`/admin/products/${productId}/`);
        setProduct(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch product details.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) return <p className="text-center mt-6">Loading product...</p>;
  if (error) return <p className="text-center mt-6 text-red-500">{error}</p>;
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl relative overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center bg-gray-100 px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">Product Details</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-gray-500 hover:text-gray-700"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Image */}
          <div className="md:col-span-1 flex justify-center items-center">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-44 h-44 object-cover rounded-xl shadow-md"
            />
          </div>

          {/* Details */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <Field label="Product Name" value={product.name} />
            <Field label="Category" value={product.category} />
            <Field label="Price" value={`₹ ${product.price}`} />
            <Field label="Quantity" value={product.quantity} />
            <Field label="Shelf Life" value={`${product.shelf_life} months`} />
            <Field label="Storage" value={product.storage} />
            <Field
              label="Status"
              value={product.is_active ? "Active" : "Inactive"}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-3">
            <Field label="Description" value={product.description} multiline />
          </div>

          {/* Benefits */}
          <div className="md:col-span-3">
            <Field label="Benefits" value={product.benefits} multiline />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 px-6 py-4 bg-gray-50">
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewProductModal;

/* ---------- Reusable Field ---------- */
const Field = ({ label, value, multiline }) => (
  <div className={multiline ? "col-span-2" : ""}>
    <p className="text-xs text-gray-500 mb-1">{label}</p>
    <div
      className={`bg-gray-100 px-3 py-2 text-sm text-gray-800 rounded-xl ${
        multiline ? "min-h-[60px] p-4" : ""
      }`}
    >
      {value || "-"}
    </div>
  </div>
);
