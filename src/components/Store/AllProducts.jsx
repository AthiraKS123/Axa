import { useEffect, useState } from "react";
import { fetchAllProducts, fetchProductById } from "../../api/ProductApi";
import { Eye } from "lucide-react";
import { Pencil } from "lucide-react";
import { Trash2 } from "lucide-react";
import { deleteProduct } from "../../api/ProductApi";


import AddProductModal from "./AddProductModal";
import { useNavigate } from "react-router-dom";

const AllProducts = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const [viewProduct, setViewProduct] = useState(null);
  const [viewLoading, setViewLoading] = useState(false);
  const [editProduct, setEditProduct] = useState(null);

  const handleEdit = async (productId) => {
    try {
      // Reset first so React notices the modal should re-render
      setEditProduct(null);

      const data = await fetchProductById(productId);
      setEditProduct(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (productId) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this product?"
  );



  if (!confirmDelete) return;

  try {
    await deleteProduct(productId);

    // Remove from UI immediately
    setProducts((prev) =>
      prev.filter((product) => product.id !== productId)
    );
  } catch (error) {
    console.error("Delete failed:", error);
    alert("Failed to delete product");
  }
};


  // useEffect(() => {
  //   fetchAllProducts().then((data) => {
  //     setProducts(Array.isArray(data) ? data : data?.results ?? []);
  //   });
  // }, []);

  const handleView = async (productId) => {
    navigate(`/products/${productId}`);

    try {
      setViewLoading(true);
      const data = await fetchProductById(productId);
      setViewProduct(data);
    } catch (err) {
      console.error(err);
    } finally {
      setViewLoading(false);
    }
  };

  useEffect(() => {
    const loadProducts = async () => {
      const data = await fetchAllProducts();
      setProducts(Array.isArray(data) ? data : (data?.results ?? []));
    };
    loadProducts();
  }, []);

  const filteredProducts = products.filter(
    (p) =>
      p.name?.toLowerCase().includes(search.toLowerCase()) ||
      p.category_name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Products</h1>

        <div className="flex gap-2 flex-col sm:flex-row">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 border rounded-md text-sm focus:ring-2 focus:ring-blue-500"
          />

          <button
            onClick={() => setShowModal(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
          >
            + Add Product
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
                Product ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">
                Price
              </th>

              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {filteredProducts.map((product, index) => (
              <tr key={product.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">{index + 1}</td>
                <td className="px-6 py-4 text-sm">#{product.id}</td>
                <td className="px-6 py-4 text-sm font-medium">
                  {product.name}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">
                  {product.category_name}
                </td>
                <td className="px-6 py-4 text-sm">₹ {product.price}</td>
                {/* <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      product.is_active
                        ? "bg-green-100 text-green-800"
                        : "bg-red-100 text-red-800"
                    }`}
                  >
                    {product.is_active ? "Active" : "Inactive"}
                  </span>
                </td> */}
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleView(product.id)}
                    className="inline-flex items-center gap-1 px-4 py-1 border border-blue-500 text-blue-500 rounded-full text-xs hover:bg-blue-50"
                  >
                    <Eye size={14} />
                    View
                  </button>
                  <button
                    onClick={() => handleEdit(product.id)}
                    className="inline-flex items-center gap-1 px-3 py-1 border border-green-500 text-green-600 rounded-full text-xs hover:bg-green-50"
                  >
                    <Pencil size={14} /> Edit
                  </button>
                   <button
    onClick={() => handleDelete(product.id)}
    className="inline-flex items-center gap-1 px-3 py-1 border border-red-500 text-red-600 rounded-full text-xs hover:bg-red-50"
  >
    <Trash2 size={14} />
    Delete
  </button>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={7} className="text-center py-6 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {showModal && (
        <AddProductModal
          onClose={() => setShowModal(false)}
          onSuccess={(newProduct) => {
            setProducts((prev) => [newProduct, ...prev]);
            setShowModal(false);
          }}
        />
      )}
      {viewProduct && (
        <ViewProductModal
          product={viewProduct}
          onClose={() => setViewProduct(null)}
        />
      )}
      {editProduct && (
        <AddProductModal
          mode="edit"
          product={editProduct}
          onClose={() => setEditProduct(null)}
          onSuccess={(updatedProduct) => {
            setProducts((prev) =>
              prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
            );
            setEditProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default AllProducts;
