// import { useEffect, useState } from "react";
// import { fetchAllCategories } from "../../api/CategoryApi";
// import { addNewProduct, updateProduct } from "../../api/ProductApi";

// const AddProductModal = ({
//   onClose,
//   onSuccess,
//   mode = "create",
//   product = null,
// }) => {
//   const [categories, setCategories] = useState([]);
//   const [loadingCats, setLoadingCats] = useState(true);

//   const [form, setForm] = useState({
//     category_id: "",
//     name: "",
//     description: "",
//     price: "",
//     quantity: "",
//     shelf_life: "",
//     storage: "",
//     benefits: "",
//   });

//   const [image, setImage] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   //   useEffect(() => {
//   //     if (mode === "edit" && product) {
//   //       setForm({
//   //         category_id: product.category_id || "",
//   //         name: product.name || "",
//   //         description: product.description || "",
//   //         price: product.price || "",
//   //         quantity: product.quantity || "",
//   //         shelf_life: product.shelf_life || "",
//   //         storage: product.storage || "",
//   //         benefits: product.benefits || "",
//   //       });
//   //     }
//   //   }, [mode, product]);

//   useEffect(() => {
//     if (mode === "edit" && product) {
//       // Map category name to ID if your API doesn't return category_id
//       const categoryObj = categories.find((c) => c.name === product.category);
//       setForm({
//         category_id: categoryObj?.id || "",
//         name: product.name || "",
//         description: product.description || "",
//         price: product.price || "",
//         quantity: product.quantity || "",
//         shelf_life: product.shelf_life || "",
//         storage: product.storage || "",
//         benefits: product.benefits || "",
//       });
//     }
//   }, [mode, product, categories]); // ✅ add categories to dependency array

//   useEffect(() => {
//     const loadCategories = async () => {
//       try {
//         const data = await fetchAllCategories();
//         setCategories(Array.isArray(data) ? data : data?.results ?? []);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoadingCats(false);
//       }
//     };
//     loadCategories();
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   //   const handleSubmit = async (e) => {
//   //     e.preventDefault();
//   //     setError("");

//   //     if (!form.category_id || !form.name) {
//   //       setError("Category and name are required");
//   //       return;
//   //     }

//   //     if (mode === "create" && !image) {
//   //       setError("Image is required");
//   //       return;
//   //     }

//   //     try {
//   //       setLoading(true);

//   //       const payload = new FormData();
//   //       payload.append("category_id", form.category_id);
//   //       payload.append("name", form.name);
//   //       payload.append("description", form.description);
//   //       payload.append("price", form.price);
//   //       payload.append("quantity", form.quantity);
//   //       payload.append("shelf_life", form.shelf_life);
//   //       payload.append("storage", form.storage);
//   //       payload.append("benefits", form.benefits);
//   //       if (image) {
//   //         payload.append("image", image);
//   //       }
//   //       let res;

//   //       if (mode === "edit") {
//   //         res = await updateProduct(product.id, payload); // ✅ PUT
//   //       } else {
//   //         res = await addNewProduct(payload); // ✅ POST
//   //       }

//   //       onSuccess(res);
//   //       onClose();
//   //     } catch (err) {
//   //       console.error(err);
//   //       setError("Failed to add product");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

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

//       // Only append image if user selected a new one
//       if (image) {
//         payload.append("image", image);
//       }

//       // Preserve status when editing
//       if (mode === "edit") {
//         payload.append("is_active", product.is_active); // ✅ Add this
//       }

//       let res;
//       if (mode === "edit") {
//         res = await updateProduct(product.id, payload); // PUT
//       } else {
//         res = await addNewProduct(payload); // POST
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

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
//       <div className="bg-white rounded-xl w-full max-w-2xl p-6 overflow-y-auto max-h-[90vh]">
//         <h2 className="text-lg font-semibold mb-4">
//           {mode === "edit" ? "Edit Product" : "Add Product"}
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Category */}
//           <select
//             name="category_id"
//             value={form.category_id}
//             onChange={(e) =>
//               setForm((p) => ({ ...p, category_id: e.target.value }))
//             }
//             className="w-full border px-4 py-2 rounded-md text-sm"
//           >
//             <option value="">Select Category</option>
//             {categories.map((c) => (
//               <option key={c.id} value={c.id}>
//                 {c.name}
//               </option>
//             ))}
//           </select>

//           <input
//             name="name"
//             placeholder="Product Name"
//             value={form.name}
//             onChange={handleChange}
//             className="w-full border px-4 py-2 rounded-md text-sm"
//           />

//           <textarea
//             name="description"
//             placeholder="Description"
//             value={form.description}
//             onChange={handleChange}
//             rows={3}
//             className="w-full border px-4 py-2 rounded-md text-sm"
//           />

//           <div className="grid grid-cols-2 gap-4">
//             <input
//               name="price"
//               type="number"
//               step="0.01"
//               placeholder="Price"
//               value={form.price}
//               onChange={handleChange}
//               className="w-full border px-4 py-2 rounded-md text-sm"
//             />

//             <input
//               name="quantity"
//               placeholder="Quantity (eg: 5 kg)"
//               value={form.quantity}
//               onChange={handleChange}
//               className="w-full border px-4 py-2 rounded-md text-sm"
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-4">
//             <input
//               name="shelf_life"
//               placeholder="Shelf life (eg: 12 months)"
//               value={form.shelf_life}
//               onChange={handleChange}
//               className="w-full border px-4 py-2 rounded-md text-sm"
//             />

//             <input
//               name="storage"
//               placeholder="Storage instructions"
//               value={form.storage}
//               onChange={handleChange}
//               className="w-full border px-4 py-2 rounded-md text-sm"
//             />
//           </div>

//           <textarea
//             name="benefits"
//             placeholder="Benefits (comma separated)"
//             value={form.benefits}
//             onChange={handleChange}
//             rows={2}
//             className="w-full border px-4 py-2 rounded-md text-sm"
//           />

//           {/* Show current image if editing and no new image selected */}
//           {mode === "edit" && product?.image_url && !image && (
//             <img
//               src={product.image_url}
//               alt="Current product"
//               className="w-32 h-32 object-cover rounded-md mb-2 border"
//             />
//           )}

//           <input
//             type="file"
//             accept="image/*"
//             onChange={(e) => setImage(e.target.files[0])}
//             className="w-full text-sm"
//           />
//           {image && (
//             <img
//               src={URL.createObjectURL(image)}
//               alt="Preview"
//               className="w-32 h-32 object-cover rounded-md mt-2 border"
//             />
//           )}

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
//               className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md"
//             >
//               {loading ? "Saving..." : mode === "edit" ? "Update" : "Save"}
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default AddProductModal;



import { useEffect, useState, useRef } from "react";
import { fetchAllCategories } from "../../api/CategoryApi";
import { addNewProduct, updateProduct } from "../../api/ProductApi";
import { X, Upload, Package, Info, Coins, Calendar, Archive, Plus, Trash2, CheckCircle2 } from "lucide-react";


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

  const [imagePreview, setImagePreview] = useState(null);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (mode === "edit" && product) {
      // ✅ FIX: handle both name-based and ID-based category matches
      let catId = product.category_id;
      if (!catId && categories.length > 0) {
        const found = categories.find(c => c.name === product.category || c.id === product.category);
        catId = found?.id || "";
      }

      setForm({
        category_id: catId || "",
        name: product.name || "",
        description: product.description || "",
        price: product.price || "",
        quantity: product.quantity || "",
        shelf_life: product.shelf_life || "",
        storage: product.storage || "",
        benefits: product.benefits || "",
      });
      if (product.image) {
        setImagePreview(product.image);
      }
    }
  }, [mode, product, categories]);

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

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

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
      // ✅ FIX: rename category_id to category as expected by backend
      payload.append("category", form.category_id); 
      payload.append("name", form.name);
      payload.append("description", form.description);
      payload.append("price", form.price);
      payload.append("quantity", form.quantity);
      payload.append("shelf_life", form.shelf_life);
      payload.append("storage", form.storage);
      payload.append("benefits", form.benefits);

      if (image) {
        payload.append("image", image);
      }

      if (mode === "edit") {
        payload.append("is_active", product.is_active ?? true);
      }

      let res;
      if (mode === "edit") {
        res = await updateProduct(product.id, payload);
      } else {
        res = await addNewProduct(payload);
      }

      onSuccess(res);
      onClose();
    } catch (err) {
      console.error(err);
      setError("Failed to save product. Please check your data.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-gray-900/40 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white/95 backdrop-blur-xl border border-white/20 rounded-3xl w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-gray-50/50">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Package className="text-blue-600" size={24} />
              {mode === "edit" ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {mode === "edit" ? "Update details for the existing product" : "Fill in the details to create a new product"}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <div className="flex-1 overflow-y-auto px-8 py-8 custom-scrollbar">
          <form id="product-form" onSubmit={handleSubmit} className="space-y-8">
            
            {/* Top Identity Section */}
            <div className="grid md:grid-cols-2 gap-6 p-6 bg-blue-50/30 rounded-3xl border border-blue-100/50">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-1">
                  Product Name
                </label>
                <input
                  name="name"
                  placeholder="e.g. Purified Drinking Water"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none shadow-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700 ml-1">
                  Category
                </label>
                <div className="relative">
                  <select
                    name="category_id"
                    value={form.category_id}
                    onChange={(e) => setForm(p => ({ ...p, category_id: e.target.value }))}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-5 py-3.5 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none appearance-none shadow-sm cursor-pointer"
                  >
                    <option value="">Select a category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                    <Plus size={16} />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-5 gap-10">
              
              {/* LEFT: Image Selection (2/5) */}
              <div className="lg:col-span-2 space-y-4">
                <label className="block text-sm font-bold text-gray-700 ml-1 flex items-center gap-1.5">
                  Product Image
                </label>
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className={`group relative h-48 rounded-3xl border-2 border-dashed transition-all cursor-pointer overflow-hidden flex flex-col items-center justify-center gap-2
                    ${imagePreview ? 'border-blue-200 bg-blue-50/20' : 'border-gray-200 bg-gray-50 hover:bg-white hover:border-blue-300'}`}
                >
                  {imagePreview ? (
                    <>
                      <img 
                        src={imagePreview} 
                        alt="Preview" 
                        className="w-full h-full object-contain p-4 transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                        <div className="bg-white px-4 py-2 rounded-xl text-xs font-bold text-gray-900 flex items-center gap-2 shadow-xl">
                          <Upload size={14} /> Change Photo
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="p-3 bg-white rounded-2xl shadow-sm text-blue-600">
                        <Upload size={24} />
                      </div>
                      <div className="text-center px-4">
                        <p className="text-xs font-bold text-gray-900">Upload Image</p>
                        <p className="text-[10px] text-gray-500 mt-1">PNG, JPG up to 5MB</p>
                      </div>
                    </>
                  )}
                  <input 
                    ref={fileInputRef}
                    type="file" 
                    accept="image/*" 
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </div>
              </div>

              {/* RIGHT: Pricing & Details (3/5) */}
              <div className="lg:col-span-3 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Price (₹)</label>
                    <input
                      name="price"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={form.price}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none shadow-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Quantity</label>
                    <input
                      name="quantity"
                      placeholder="e.g. 20 Litres"
                      value={form.quantity}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Shelf Life</label>
                    <input
                      name="shelf_life"
                      placeholder="e.g. 30 days"
                      value={form.shelf_life}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none shadow-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Storage</label>
                    <input
                      name="storage"
                      placeholder="e.g. Cool & Dry"
                      value={form.storage}
                      onChange={handleChange}
                      className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Description</label>
                  <textarea
                    name="description"
                    placeholder="Brief overview of the product..."
                    value={form.description}
                    onChange={handleChange}
                    rows={2}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none resize-none shadow-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">Key Benefits</label>
                  <textarea
                    name="benefits"
                    placeholder="Separate benefits with commas (e.g. Mineral enriched, BPA free)..."
                    value={form.benefits}
                    onChange={handleChange}
                    rows={1}
                    className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none resize-none shadow-sm"
                  />
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center gap-3 text-red-600 text-sm animate-in fade-in slide-in-from-top-1">
                <Info size={16} />
                {error}
              </div>
            )}
          </form>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-gray-100 bg-gray-50/50 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-gray-400 italic">
            <CheckCircle2 size={12} />
            All fields are saved securely to our servers
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all"
            >
              Discard Changes
            </button>
            <button
              form="product-form"
              type="submit"
              disabled={loading}
              className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-200 hover:opacity-90 active:scale-[0.98] transition-all flex items-center gap-2 disabled:bg-gray-400"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : mode === "edit" ? "Modify Product" : "Create Product"}
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #e5e7eb;
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #d1d5db;
        }
      `}} />
    </div>
  );
};

export default AddProductModal;