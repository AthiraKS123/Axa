import { useEffect, useState } from "react";
import { fetchAllCategories } from "../../api/CategoryApi";
import { addNewProduct, updateProduct } from "../../api/ProductApi";

const AddProductModal = ({
  onClose,
  onSuccess,
  mode = "create",
  product = null,
}) => {
  const [categories, setCategories] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);

  const [form, setForm] = useState({
    category_id: "",
    name: "",
    description: "",
    price: "",
    quantity: "",
    shelf_life: "",
    storage: "",
    benefits: "",
  });

  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  //   useEffect(() => {
  //     if (mode === "edit" && product) {
  //       setForm({
  //         category_id: product.category_id || "",
  //         name: product.name || "",
  //         description: product.description || "",
  //         price: product.price || "",
  //         quantity: product.quantity || "",
  //         shelf_life: product.shelf_life || "",
  //         storage: product.storage || "",
  //         benefits: product.benefits || "",
  //       });
  //     }
  //   }, [mode, product]);

  useEffect(() => {
    if (mode === "edit" && product) {
      // Map category name to ID if your API doesn't return category_id
      const categoryObj = categories.find((c) => c.name === product.category);
      setForm({
        category_id: categoryObj?.id || "",
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        quantity: product.quantity || "",
        shelf_life: product.shelf_life || "",
        storage: product.storage || "",
        benefits: product.benefits || "",
      });
    }
  }, [mode, product, categories]); // ✅ add categories to dependency array

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await fetchAllCategories();
        setCategories(Array.isArray(data) ? data : data?.results ?? []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoadingCats(false);
      }
    };
    loadCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  //   const handleSubmit = async (e) => {
  //     e.preventDefault();
  //     setError("");

  //     if (!form.category_id || !form.name) {
  //       setError("Category and name are required");
  //       return;
  //     }

  //     if (mode === "create" && !image) {
  //       setError("Image is required");
  //       return;
  //     }

  //     try {
  //       setLoading(true);

  //       const payload = new FormData();
  //       payload.append("category_id", form.category_id);
  //       payload.append("name", form.name);
  //       payload.append("description", form.description);
  //       payload.append("price", form.price);
  //       payload.append("quantity", form.quantity);
  //       payload.append("shelf_life", form.shelf_life);
  //       payload.append("storage", form.storage);
  //       payload.append("benefits", form.benefits);
  //       if (image) {
  //         payload.append("image", image);
  //       }
  //       let res;

  //       if (mode === "edit") {
  //         res = await updateProduct(product.id, payload); // ✅ PUT
  //       } else {
  //         res = await addNewProduct(payload); // ✅ POST
  //       }

  //       onSuccess(res);
  //       onClose();
  //     } catch (err) {
  //       console.error(err);
  //       setError("Failed to add product");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.category_id || !form.name) {
      setError("Category and name are required");
      return;
    }

    if (mode === "create" && !image) {
      setError("Image is required");
      return;
    }

    try {
      setLoading(true);

      const payload = new FormData();
      payload.append("category_id", form.category_id);
      payload.append("name", form.name);
      payload.append("description", form.description);
      payload.append("price", form.price);
      payload.append("quantity", form.quantity);
      payload.append("shelf_life", form.shelf_life);
      payload.append("storage", form.storage);
      payload.append("benefits", form.benefits);

      // Only append image if user selected a new one
      if (image) {
        payload.append("image", image);
      }

      // Preserve status when editing
      if (mode === "edit") {
        payload.append("is_active", product.is_active); // ✅ Add this
      }

      let res;
      if (mode === "edit") {
        res = await updateProduct(product.id, payload); // PUT
      } else {
        res = await addNewProduct(payload); // POST
      }

      onSuccess(res);
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to add product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
        <h2 className="text-lg font-semibold mb-4">
          {mode === "edit" ? "Edit Product" : "Add Product"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Category */}
          <select
            name="category_id"
            value={form.category_id}
            onChange={(e) =>
              setForm((p) => ({ ...p, category_id: e.target.value }))
            }
            className="w-full border px-4 py-2 rounded-md text-sm"
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-md text-sm"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border px-4 py-2 rounded-md text-sm"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              name="price"
              type="number"
              step="0.01"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md text-sm"
            />

            <input
              name="quantity"
              placeholder="Quantity (eg: 5 kg)"
              value={form.quantity}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <input
              name="shelf_life"
              placeholder="Shelf life (eg: 12 months)"
              value={form.shelf_life}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md text-sm"
            />

            <input
              name="storage"
              placeholder="Storage instructions"
              value={form.storage}
              onChange={handleChange}
              className="w-full border px-4 py-2 rounded-md text-sm"
            />
          </div>

          <textarea
            name="benefits"
            placeholder="Benefits (comma separated)"
            value={form.benefits}
            onChange={handleChange}
            rows={2}
            className="w-full border px-4 py-2 rounded-md text-sm"
          />

          {/* Show current image if editing and no new image selected */}
          {mode === "edit" && product?.image_url && !image && (
            <img
              src={product.image_url}
              alt="Current product"
              className="w-32 h-32 object-cover rounded-md mb-2 border"
            />
          )}

          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full text-sm"
          />
          {image && (
            <img
              src={URL.createObjectURL(image)}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-md mt-2 border"
            />
          )}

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
              className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md"
            >
              {loading ? "Saving..." : mode === "edit" ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddProductModal;
