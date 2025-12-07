import React from "react";

const Navbar = ({ searchTerm, setSearchTerm, theme, toggleTheme }) => {
  return (
    <nav className="sticky top-0 z-40 p-4 bg-white dark:bg-gray-800 shadow-md smooth-transition">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
          Dashboard
        </h1>
        <div className="flex items-center space-x-4 w-full max-w-md mx-4">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products by title "
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full py-2 pl-10 pr-4 border border-gray-300 dark:border-gray-600 
              bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 
              rounded-full focus:ring-blue-500 focus:border-blue-500 smooth-transition shadow-inner"
            />
            <svg
              className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
