import React from "react";

const ProductCard = ({ product, onEdit, onDelete }) => {
  const cardClasses = `
    p-5 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700
    bg-white dark:bg-gray-800 smooth-transition
    hover:shadow-xl hover:scale-[1.02]
    flex flex-col
    ${product.isDeleting ? 'opacity-0 translate-y-10 transition-all duration-300' : ''}
    ${product.isNew || product.isUpdated ? 'animate-pulse-once ring-4 ring-blue-500/50' : ''}
  `;

  return (
    <div className={cardClasses}>
      <div className="h-40 overflow-hidden rounded-xl mb-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover hover:opacity-80"
        />
      </div>

      <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/50 px-2 py-0.5 rounded-full">
        {product.category}
      </span>

      <h2 className="text-lg font-bold text-gray-900 dark:text-gray-100 mt-2 truncate">
        {product.title}
      </h2>

      <p className="text-2xl font-extrabold text-green-600 dark:text-green-400 mt-1 mb-3">
        ${product.price ? Number(product.price).toFixed(2) : "0.00"}
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
        {product.description}
      </p>

      <div className="flex justify-end mt-4 space-x-3">
        <button
          onClick={() => onEdit(product)}
          className="text-indigo-600 dark:text-indigo-400 px-3 py-1.5 rounded-lg border border-indigo-200 dark:border-indigo-600 cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(product.id, product.title)}
          className="text-red-600 dark:text-red-400 px-3 py-1.5 rounded-lg border border-red-200 dark:border-red-600 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
