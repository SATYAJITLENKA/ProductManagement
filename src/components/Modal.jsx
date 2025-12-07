import React from "react";

const Modal = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center 
      bg-black bg-opacity-60 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl 
        max-w-lg w-11/12 p-6 smooth-transition"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center 
        border-b dark:border-gray-700 pb-3 mb-4">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            {title}
          </h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
            ✕
          </button>
        </div>

        <div className="max-h-96 overflow-y-auto text-white">{children}</div>

        <div className="flex justify-end pt-4 border-t dark:border-gray-700 mt-4">
          {footer}
        </div>
      </div>
    </div>
  );
};

export default Modal;
