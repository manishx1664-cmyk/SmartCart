import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';

export default function AdminDashboard() {
  const { user, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  // Show loading spinner while auth is being checked
  if (loading) {
    return <LoadingSpinner />;
  }

  // Check if user is admin
  const isAdmin = user?.role === 'ADMIN';

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">You do not have permission to access this page.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Admin Dashboard</h1>

        {/* Admin Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Products</h3>
            <p className="text-3xl font-bold text-blue-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Orders</h3>
            <p className="text-3xl font-bold text-green-600">0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Revenue</h3>
            <p className="text-3xl font-bold text-purple-600">$0</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-gray-600 text-sm font-semibold mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-orange-600">0</p>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Product Management */}
          <Link to="/admin/products" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">📦</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Product Management</h2>
            <p className="text-gray-600 mb-4">Add, edit, or delete products from your inventory.</p>
            <span className="text-blue-600 font-semibold hover:text-blue-800">Manage Products →</span>
          </Link>

          {/* Orders */}
          <Link to="/orders" className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition">
            <div className="text-4xl mb-4">📋</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Orders</h2>
            <p className="text-gray-600 mb-4">View and manage customer orders.</p>
            <span className="text-blue-600 font-semibold hover:text-blue-800">View Orders →</span>
          </Link>

          {/* Categories */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🏷️</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Categories</h2>
            <p className="text-gray-600 mb-4">Manage product categories and organization.</p>
            <button className="text-blue-600 font-semibold hover:text-blue-800">Manage Categories →</button>
          </div>

          {/* Users */}
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">👥</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Users</h2>
            <p className="text-gray-600 mb-4">View and manage user accounts.</p>
            <button className="text-blue-600 font-semibold hover:text-blue-800">Manage Users →</button>
          </div>
        </div>

        {/* Quick Stats Section */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Quick Statistics</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-700">Average Order Value</span>
              <span className="font-bold text-lg">$0.00</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-700">Pending Orders</span>
              <span className="font-bold text-lg">0</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-200">
              <span className="text-gray-700">Low Stock Items</span>
              <span className="font-bold text-lg">0</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-700">Active Users</span>
              <span className="font-bold text-lg">0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
