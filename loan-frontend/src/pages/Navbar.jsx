// Navbar.jsx
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const [role, setRole] = useState(localStorage.getItem("role"));
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("token"));

const handleLogout = () => {
  localStorage.clear();
  setRole(null);
  setIsLoggedIn(false);

  // 🔥 Notify Navbar
  window.dispatchEvent(new Event("authChanged"));

  navigate("/login");
};
console.log("token =", localStorage.getItem("token"));
console.log("role =", localStorage.getItem("role"));
console.log("userId =", localStorage.getItem("userId"));


  // 🔹 Sync state with localStorage changes
useEffect(() => {
  const syncAuth = () => {
    setRole(localStorage.getItem("role"));
    setIsLoggedIn(!!localStorage.getItem("token"));
  };

  syncAuth();

  window.addEventListener("storage", syncAuth);
  window.addEventListener("authChanged", syncAuth); // 👈 added

  return () => {
    window.removeEventListener("storage", syncAuth);
    window.removeEventListener("authChanged", syncAuth); // 👈 added
  };
}, []);


  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div
          className="text-3xl font-extrabold cursor-pointer hover:text-gray-200 transition"
          onClick={() => navigate("/")}
        >
          Loan 🔗 Link
        </div>

        {/* Links */}
        <div className="space-x-6 flex items-center font-medium">
          <Link to="/" className="hover:text-gray-300 transition">Home</Link>
          <Link to="/about" className="hover:text-gray-300 transition">About</Link>
          <Link to="/contact" className="hover:text-gray-300 transition">Contact</Link>

          {!isLoggedIn && (
            <>
              <Link
                to="/login"
                  className="hover:text-gray-300 transition"              >
                Login
              </Link>
              <Link
                to="/register"
                className="hover:text-gray-300 transition" 
              >
                Register
              </Link>
            </>
          )}

          {isLoggedIn && role === "user" && (
            <>
              <Link to="/user/loans" className="hover:text-gray-300 transition">Your Loans</Link>
              <Link to="/user/banks" className="hover:text-gray-300 transition">Bank Details</Link>
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 transition" 
                >
                Logout
              </button>
            </>
          )}

          {isLoggedIn && role === "admin" && (
            <>
              <Link to="/admin/loans" className="hover:text-gray-300 transition">Admin Loans</Link>
              <Link to="/admin/banks" className="hover:text-gray-300 transition">Admin Banks</Link>
              <Link to="/admin/loans-management" className="hover:text-gray-300 transition">Loan Management</Link>
              <button
                onClick={handleLogout}
                className="text-red-500 hover:text-red-600 transition" 
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
