import React, { useEffect, useState } from "react";
import api from "../context/api/api";

const CreateProduct = () =>{
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [preview, setPreview] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    available: true,
    image: null,
  });

  // ============================
  // CATEGORY NAMES
  // ============================

  const categories = {
    1: "Cake",
    2: "Bread",
    3: "Cupcakes",
    4: "Cookies",
    5: "Drinks",
    6: "Donuts",
  };

  // ============================
  // FETCH PRODUCTS
  // ============================

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await api.get("products/product/");

      console.log("Products:", res.data);

      setProducts(res.data);
    } catch (error) {
      console.log(error);

      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ============================
  // HANDLE INPUT
  // ============================

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    // IMAGE
    if (type === "file") {
      const file = files[0];

      setFormData((prev) => ({
        ...prev,
        image: file,
      }));

      if (file) {
        setPreview(URL.createObjectURL(file));
      }

      return;
    }

    // CHECKBOX
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        [name]: checked,
      }));

      return;
    }

    // NORMAL INPUT
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ============================
  // RESET FORM
  // ============================

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      available: true,
      image: null,
    });

    setPreview(null);

    setEditingId(null);

    setError("");
  };

  // ============================
  // SUBMIT PRODUCT
  // ============================

  const handleSubmit = async (e) => {
      e.preventDefault();

      try {
        setSaving(true);
        setError("");

        const data = new FormData();

        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("price", formData.price);
        data.append("category", formData.category);
        data.append("available", formData.available ? "true" : "false");

        if (formData.image) {
          data.append("image", formData.image);
        }

        // DEBUG: see exactly what is being sent
        for (let pair of data.entries()) {
          console.log(pair[0], pair[1]);
        }

        // UPDATE
        if (editingId) {
          const res = await api.patch(
            `products/product/${editingId}/`,
            data
          );

          setProducts((prev) =>
            prev.map((product) =>
              product.id === editingId ? res.data : product
            )
          );

          alert("Product updated successfully!");
        }

        // CREATE
        else {
          const res = await api.post(
            "products/product/",
            data
          );

          console.log("Created product:", res.data);

          setProducts((prev) => [
            ...prev,
            res.data,
          ]);

          alert("Product added successfully!");
        }

        resetForm();

      } catch (error) {
        console.log(
          "Save product error:",
          error.response?.data
        );

        console.log(
          "Status:",
          error.response?.status
        );

        setError(
          typeof error.response?.data === "object"
            ? JSON.stringify(error.response.data)
            : error.response?.data ||
              "Something went wrong while saving the product."
        );

      } finally {
        setSaving(false);
      }
    };

  // ============================
  // EDIT PRODUCT
  // ============================

  const editProduct = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      category: product.category || "",
      available: product.available,
      image: null,
    });

    setPreview(product.image || null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // ============================
  // DELETE PRODUCT
  // ============================

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(
        `products/product/${id}/`
      );

      setProducts((prev) =>
        prev.filter(
          (product) => product.id !== id
        )
      );

      alert("Product deleted successfully!");

    } catch (error) {
      console.log(error);

      alert("Failed to delete product.");
    }
  };

  // ============================
  // TOGGLE AVAILABILITY
  // ============================

  const toggleAvailability = async (product) => {
    try {
      const data = new FormData();

      data.append(
        "available",
        product.available ? "false" : "true"
      );

      const res = await api.patch(
        `products/product/${product.id}/`,
        data
      );

      setProducts((prev) =>
        prev.map((item) =>
          item.id === product.id
            ? res.data
            : item
        )
      );

    } catch (error) {
      console.log(
        "Availability error:",
        error.response?.data
      );

      alert(
        "Failed to update product availability."
      );
    }
  };

  // ============================
  // LOADING SCREEN
  // ============================

  if (loading) {
    return (
      <div className="min-h-screen bg-amber-50 flex items-center justify-center">

        <div className="text-center">

          <div className="text-6xl mb-4">
            🧁
          </div>

          <p className="text-xl font-semibold text-amber-800">
            Loading bakery products...
          </p>

        </div>

      </div>
    );
  }

  // ============================
  // PAGE
  // ============================

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 p-4 md:p-8">

      {/* =====================================
          HEADER
      ===================================== */}

      <div className="max-w-7xl mx-auto mb-8">

        <div className="bg-gradient-to-r from-amber-800 to-orange-700 rounded-3xl p-6 md:p-8 text-white shadow-xl">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <p className="text-amber-200 font-medium mb-2">
                BAKERY ADMINISTRATION
              </p>

              <h1 className="text-3xl md:text-5xl font-bold">
                Product Management 
              </h1>

              <p className="mt-3 text-amber-100">
                Manage your bakery products, prices and availability.
              </p>

            </div>

            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-5 text-center">

              <p className="text-amber-100 text-sm">
                Total Products
              </p>

              <p className="text-4xl font-bold">
                {products.length}
              </p>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================
          ERROR
      ===================================== */}

      {error && (
        <div className="max-w-7xl mx-auto mb-6">

          <div className="bg-red-100 border border-red-300 text-red-700 rounded-xl p-4 flex items-center gap-3">

            <span className="text-2xl">
              ⚠️
            </span>

            <p>
              {error}
            </p>

          </div>

        </div>
      )}

      {/* =====================================
          FORM CARD
      ===================================== */}

      <div className="max-w-7xl mx-auto mb-10">

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

          {/* FORM HEADER */}

          <div className="bg-gradient-to-r from-amber-100 to-orange-100 px-6 py-5 border-b border-amber-200">

            <div className="flex items-center justify-between">

              <div>

                <h2 className="text-2xl font-bold text-amber-900">

                  {editingId
                    ? "✏️ Edit Product"
                    : "➕ Add New Product"}

                </h2>

                <p className="text-gray-600 mt-1">

                  {editingId
                    ? "Update the product details below."
                    : "Add a new item to your bakery menu."}

                </p>

              </div>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-white text-gray-600 px-4 py-2 rounded-xl shadow hover:bg-red-50 hover:text-red-600 transition"
                >
                  ✕ Cancel
                </button>
              )}

            </div>

          </div>

          {/* FORM */}

          <form
            onSubmit={handleSubmit}
            className="p-6 md:p-8"
          >

            <div className="grid md:grid-cols-2 gap-6">

              {/* PRODUCT NAME */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Chocolate Cake"
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                />

              </div>

              {/* PRICE */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Price
                </label>

                <div className="relative">

                  <span className="absolute left-4 top-3 text-gray-500 font-medium">
                    KES
                  </span>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="1500"
                    min="0"
                    required
                    className="w-full border border-gray-300 rounded-xl px-4 py-3 pl-14 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />

                </div>

              </div>

              {/* CATEGORY */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="1">
                    Cake
                  </option>

                  <option value="2">
                     Bread
                  </option>

                  <option value="3">
                     Cupcakes
                  </option>

                  <option value="4">
                     Cookies
                  </option>

                  <option value="5">
                     Drinks
                  </option>

                  <option value="6">
                    Donuts
                  </option>

                </select>

              </div>

              {/* IMAGE */}

              <div>

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Product Image
                </label>

                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white"
                />

              </div>

              {/* IMAGE PREVIEW */}

              {preview && (

                <div className="md:col-span-2">

                  <p className="text-sm font-semibold text-gray-700 mb-2">
                    Image Preview
                  </p>

                  <div className="relative w-48">

                    <img
                      src={preview}
                      alt="Preview"
                      className="w-48 h-48 object-cover rounded-2xl shadow-lg"
                    />

                    <button
                      type="button"
                      onClick={() => {
                        setPreview(null);

                        setFormData((prev) => ({
                          ...prev,
                          image: null,
                        }));
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white w-8 h-8 rounded-full"
                    >
                      ×
                    </button>

                  </div>

                </div>

              )}

              {/* DESCRIPTION */}

              <div className="md:col-span-2">

                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your product..."
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-amber-500"
                />

              </div>

              {/* AVAILABLE */}

              <div className="md:col-span-2">

                <div className="bg-green-50 border border-green-200 rounded-xl p-4">

                  <label className="flex items-center gap-3 cursor-pointer">

                    <input
                      type="checkbox"
                      name="available"
                      checked={formData.available}
                      onChange={handleChange}
                      className="w-5 h-5 accent-green-600"
                    />

                    <div>

                      <p className="font-semibold text-green-800">
                        Product is available
                      </p>

                      <p className="text-sm text-green-600">
                        Customers can currently order this product.
                      </p>

                    </div>

                  </label>

                </div>

              </div>

            </div>

            {/* SUBMIT */}

            <div className="flex flex-col sm:flex-row gap-3 mt-8">

              <button
                type="submit"
                disabled={saving}
                className="bg-gradient-to-r from-amber-700 to-orange-700 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:from-amber-800 hover:to-orange-800 transition disabled:opacity-50"
              >

                {saving
                  ? "⏳ Saving..."
                  : editingId
                  ? "💾 Update Product"
                  : "➕ Add Product"}

              </button>

              {editingId && (

                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-100 text-gray-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-200 transition"
                >
                  Cancel
                </button>

              )}

            </div>

          </form>

        </div>

      </div>

      {/* =====================================
          PRODUCTS HEADER
      ===================================== */}

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

          <div>

            <h2 className="text-3xl font-bold text-amber-900">
              Bakery Products
            </h2>

            <p className="text-gray-500">
              Manage everything currently on your menu.
            </p>

          </div>

          <div className="bg-amber-700 text-white px-5 py-3 rounded-2xl shadow-lg">

            <span className="font-bold">
              {products.length}
            </span>{" "}
            products

          </div>

        </div>

        {/* =====================================
            PRODUCT GRID
        ===================================== */}

        {products.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-lg p-16 text-center">

            <div className="text-7xl mb-5">
              🧁
            </div>

            <h3 className="text-2xl font-bold text-gray-700">
              No Products Yet
            </h3>

            <p className="text-gray-500 mt-2">
              Add your first bakery product using the form above.
            </p>

          </div>

        ) : (

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {products.map((product) => (

              <div
                key={product.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition duration-300"
              >

                {/* IMAGE */}

                <div className="relative">

                  {product.image ? (

                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-60 object-cover"
                    />

                  ) : (

                    <div className="w-full h-60 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">

                      <span className="text-6xl">
                        🧁
                      </span>

                    </div>

                  )}

                  {/* AVAILABILITY */}

                  <div className="absolute top-4 right-4">

                    <span
                      className={`px-3 py-1.5 rounded-full text-xs font-bold shadow ${
                        product.available
                          ? "bg-green-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >

                      {product.available
                        ? "● Available"
                        : "● Unavailable"}

                    </span>

                  </div>

                  {/* FAVORITE */}

                  {product.is_favorite && (

                    <div className="absolute top-4 left-4 bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg text-xl">
                      ❤️
                    </div>

                  )}

                </div>

                {/* PRODUCT DETAILS */}

                <div className="p-5">

                  {/* CATEGORY */}

                  <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {categories[product.category] || "Product"}
                  </span>

                  {/* NAME */}

                  <h3 className="text-xl font-bold text-gray-800">
                    {product.name}
                  </h3>

                  {/* DESCRIPTION */}

                  <p className="text-gray-500 text-sm mt-2 line-clamp-2 min-h-[40px]">
                    {product.description ||
                      "No description available."}
                  </p>

                  {/* PRICE */}

                  <div className="flex items-center justify-between mt-4">

                    <p className="text-2xl font-bold text-amber-700">
                      KES {product.price}
                    </p>

                    <span className="text-gray-400 text-sm">
                      ID #{product.id}
                    </span>

                  </div>

                  {/* DIVIDER */}

                  <div className="border-t border-gray-100 my-5" />

                  {/* ACTION BUTTONS */}

                  <div className="grid grid-cols-2 gap-2">

                    {/* EDIT */}

                    <button
                      type="button"
                      onClick={() =>
                        editProduct(product)
                      }
                      className="bg-amber-100 text-amber-800 py-2.5 rounded-xl font-semibold hover:bg-amber-200 transition"
                    >
                      ✏️ Edit
                    </button>

                    {/* DELETE */}

                    <button
                      type="button"
                      onClick={() =>
                        deleteProduct(product.id)
                      }
                      className="bg-red-100 text-red-600 py-2.5 rounded-xl font-semibold hover:bg-red-200 transition"
                    >
                      <i className="bi bi-trash-fill text-red-800 m-2 text-2xl"></i> Delete
                    </button>

                    {/* AVAILABILITY */}

                    <button
                      type="button"
                      onClick={() =>
                        toggleAvailability(product)
                      }
                      className={`col-span-2 py-2.5 rounded-xl font-semibold transition ${
                        product.available
                          ? "bg-gray-100 text-gray-700 hover:bg-red-50 hover:text-red-600"
                          : "bg-green-100 text-green-700 hover:bg-green-200"
                      }`}
                    >

                      {product.available
                        ? "🔴 Mark Unavailable"
                        : "🟢 Mark Available"}

                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default CreateProduct;