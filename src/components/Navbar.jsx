import React, { useState } from "react";

const Navbar = ({ setCurrentState }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-gray-800 shadow-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-orange-600">ShopGoo</h1>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => setCurrentState("home")}
              className="text-gray-300 hover:text-orange-600 hover:underline hover:cursor-pointer transition duration-300"
            >
              Home
            </button>
            <button
              onClick={() => {}}
              className="text-gray-300 hover:text-orange-600 hover:underline hover:cursor-pointer transition duration-300"
            >
              Products
            </button>
            <button
              onClick={() => {}}
              className="text-gray-300 hover:text-orange-600 hover:underline hover:cursor-pointer transition duration-300"
            >
              About
            </button>
            <button
              onClick={() => {}}
              className="text-gray-300 hover:text-orange-600 hover:underline hover:cursor-pointer transition duration-300"
            >
              Contact
            </button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => setCurrentState("login")}
              className="px-4 py-2 text-gray-300 hover:text-orange-600 hover:cursor-pointer transition duration-300"
            >
              Login
            </button>
            <button
              onClick={() => setCurrentState("register")}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:cursor-pointer hover:bg-orange-700 transition duration-300"
            >
              Register
            </button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-orange-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <button
              onClick={() => {
                setCurrentState("home");
                setIsMenuOpen(false);
              }}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-orange-600 hover:bg-gray-700 transition duration-300"
            >
              Home
            </button>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-orange-600 hover:bg-gray-700 transition duration-300"
            >
              Products
            </button>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-orange-600 hover:bg-gray-700 transition duration-300"
            >
              About
            </button>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="block w-full text-left px-4 py-2 text-gray-300 hover:text-orange-600 hover:bg-gray-700 transition duration-300"
            >
              Contact
            </button>
            <div className="flex gap-2 px-4 py-2 mt-2">
              <button
                onClick={() => {
                  setCurrentState("login");
                  setIsMenuOpen(false);
                }}
                className="flex-1 px-4 py-2 text-gray-300 hover:text-orange-600 transition duration-300"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setCurrentState("register");
                  setIsMenuOpen(false);
                }}
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition duration-300"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
