import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import { initialProductState } from "../utils/helpers";

const AddEditProductModal = ({ isOpen, onClose, productToEdit, onProductChange, categories }) => {
  const isEditing = !!productToEdit;
  const [formData, setFormData] = useState(initialProductState);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditing && productToEdit) {
      setFormData({
        title: productToEdit.title,
        price: productToEdit.price,
        description: productToEdit.description,
        category: productToEdit.category,
        image: productToEdit.image || initialProductState.image,
      });
    } else {
      setFormData(initialProductState);
    }
  }, [isEditing, productToEdit, isOpen]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    setLoading(true);
    await onProductChange(formData, isEditing ? "edit" : "add");
    setLoading(false);
  };

  const modalFooter = (
    <>
      <button
        onClick={onClose}
        className="px-5 py-2 bg-gray-200 dark:bg-gray-600 rounded-xl mr-3 cursor-pointer"
      >
        Cancel
      </button>
      <button
        onClick={handleSubmit}
        className="px-5 py-2 bg-blue-600 text-white rounded-xl cursor-pointer"
      >
        {loading ? 'Saving...' : isEditing ? 'Save Changes' : 'Add Product'}
      </button>
    </>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? `Edit: ${productToEdit?.title}` : "Add New Product"}
      footer={modalFooter}
    >
      <div className="space-y-4">
        <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Title" required/>

        <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Price"  required/>

        <select name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border rounded-xl text-white" required>
          <option value="">Select category</option>
          {categories.map((cat) => (
            <option key={cat} value={cat} className="text-black">{cat}</option>
          ))}
        </select>

        <input type="text" name="image" value={formData.image} onChange={handleChange} className="w-full p-3 border rounded-xl" placeholder="Image URL" />

        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-3 border rounded-xl"
          rows="3"
          placeholder="Description"
        />
      </div>
    </Modal>
  );
};

export default AddEditProductModal;
