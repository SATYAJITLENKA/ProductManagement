import React, { useEffect, useMemo, useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import AddEditProductModal from "./components/AddEditProductModal";
import {
  fetchProducts,
  fetchCategories,
  addProduct,
  editProduct,
  deleteProduct,
} from "./api/productApi";
import { generateTempId } from "./utils/helpers";

const App = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [theme, setTheme] = useState("light");

  const [message, setMessage] = useState(null);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  useEffect(() => {
    theme === "dark"
      ? document.documentElement.classList.add("dark")
      : document.documentElement.classList.remove("dark");
  }, [theme]);

  useEffect(() => {
    (async () => {
      try {
        const [productData, categoryData] = await Promise.all([
          fetchProducts(),
          fetchCategories(),
        ]);
        setProducts(productData);
        setCategories(categoryData);
      } catch {
        setMessage({ type: "error", text: "Failed to load products!" });
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter((p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, products]);

  const notify = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleProductChange = async (data, mode) => {
    if (mode === "add") {
      const newProd = await addProduct({
        ...data,
        price: Number(data.price), 
      });

      const id = generateTempId(products);
      setProducts([{ ...newProd, id, isNew: true }, ...products]);
      notify("success", "Product added!");
    } else {
      const updated = await editProduct(productToEdit.id, data);
      setProducts(
        products.map((p) =>
          p.id === productToEdit.id ? { ...updated, isUpdated: true } : p
        )
      );
      notify("success", "Product updated!");
    }
    setIsModalOpen(false);
    setProductToEdit(null);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete ${name}?`)) return;
    await deleteProduct(id);
    setProducts(products.filter((p) => p.id !== id));
    notify("warning", "Product deleted");
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 smooth-transition pb-20">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main className="max-w-7xl mx-auto py-8 px-4">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
          Product Catalog
        </h2>

        {message && (
          <div
            className={`p-4 mb-4 rounded-xl shadow ${
              message.type === "success"
                ? "bg-green-100 text-green-700"
                : message.type === "warning"
                ? "bg-yellow-100 text-yellow-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {message.text}
          </div>
        )}

        {filtered.length === 0 ? (
          <p>No products found.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onEdit={(prod) => {
                  setProductToEdit(prod);
                  setIsModalOpen(true);
                }}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}

        <button
          onClick={() => {
            setProductToEdit(null);
            setIsModalOpen(true);
          }}
          className="fixed bottom-8 right-8 p-4 bg-blue-600 text-white rounded-full shadow-xl hover:bg-blue-700 transform hover:scale-105 cursor-pointer"
        >
          +
        </button>

        <AddEditProductModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          productToEdit={productToEdit}
          onProductChange={handleProductChange}
          categories={categories}
        />
      </main>
    </div>
  );
};

export default App;
