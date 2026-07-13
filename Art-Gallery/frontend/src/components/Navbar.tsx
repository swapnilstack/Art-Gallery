import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-pink-200 via-pink-300 to-pink-400 shadow-lg">
      <div className="container mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit%2Cfl_lossy%2Ch_9000%2Cw_1200%2Cf_auto%2Cq_auto/8103728/249323_511023.png"
            alt="Art Gallery Logo"
            className="h-12 w-12 mr-3 rounded-full shadow-md"
          />
          <h1 className="text-2xl font-bold text-white drop-shadow-lg">Art Gallery</h1>
        </Link>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-6 text-white font-semibold">
          <li>
            <Link
              to="/"
              className="hover:text-black transition-colors duration-300 px-2 py-1 rounded-md hover:bg-white/20"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              className="hover:text-black transition-colors duration-300 px-2 py-1 rounded-md hover:bg-white/20"
            >
              Gallery
            </Link>
          </li>
          <li>
            <Link
              to="/artists"
              className="hover:text-black transition-colors duration-300 px-2 py-1 rounded-md hover:bg-white/20"
            >
              Artists
            </Link>
          </li>
          <li>
            <Link
              to="/exhibitions"
              className="hover:text-black transition-colors duration-300 px-2 py-1 rounded-md hover:bg-white/20"
            >
              Exhibitions
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="hover:text-black transition-colors duration-300 px-2 py-1 rounded-md hover:bg-white/20"
            >
              Contact
            </Link>
          </li>
        </ul>

        {/* Login / Signup / Logout Buttons */}
        <div className="flex space-x-3">
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transform transition-all duration-300"
            >
              Logout
            </button>
          ) : (
            <>
              <Link
                to="/login"
                className="bg-gradient-to-r from-gray-600 via-gray-700 to-gray-800 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transform transition-all duration-300"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="bg-gradient-to-r from-pink-500 via-pink-600 to-purple-500 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 transform transition-all duration-300"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
