import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAuthenticated } = useContext(AuthContext);
  const { cartCount } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold hover:text-blue-100">
          🛒 SmartCart
        </Link>

        {/* Navigation Links */}
        <div className="flex gap-6 items-center">
          <Link to="/" className="hover:text-blue-100 transition">Home</Link>
          <Link to="/products" className="hover:text-blue-100 transition">Products</Link>
          
          {isAuthenticated && (
            <>
              <Link to="/orders" className="hover:text-blue-100 transition">Orders</Link>
              {user?.role === 'ADMIN' && (
                <Link to="/admin" className="hover:text-blue-100 transition">Admin</Link>
              )}
            </>
          )}

          {/* Cart Link */}
          <Link to="/cart" className="relative hover:text-blue-100 transition">
            🛒 Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Auth Links */}
          {isAuthenticated ? (
            <div className="flex gap-4 items-center">
              <span className="text-sm">{user?.email}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link to="/login" className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-blue-100 transition">
                Login
              </Link>
              <Link to="/register" className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition">
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
