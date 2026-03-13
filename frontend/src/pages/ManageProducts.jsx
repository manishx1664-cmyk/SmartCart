import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';

export default function ManageProducts() {
  const { user, loading: authLoading } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
    imageUrl: '',
  });

  // Fetch products function
  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('Fetching products from /api/products...');
      const response = await productService.getAllProducts({ size: 100 });
      console.log('📦 Products API Response:', response);
      console.log('Response.data:', response.data);
      console.log('Response.data type:', typeof response.data);
      console.log('Is array?', Array.isArray(response.data));
      
      // Backend returns Page<Product> with products in 'content' field
      const productsArray = response.data?.content || response.data || [];
      console.log('✓ Products fetched:', productsArray);
      const finalArray = Array.isArray(productsArray) ? productsArray : [];
      console.log('Setting products to:', finalArray);
      setProducts(finalArray);
    } catch (err) {
      setError('Failed to load products');
      console.error('❌ Fetch products error:', err);
      console.error('Error message:', err.message);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories
  const fetchCategories = async () => {
    try {
      console.log('Fetching categories from /api/categories...');
      const response = await categoryService.getAllCategories();
      console.log('Raw categories response:', response);
      console.log('Response data:', response.data);
      console.log('Response data type:', typeof response.data);
      
      let categoriesArray = [];
      
      // Handle different response formats
      if (Array.isArray(response.data)) {
        categoriesArray = response.data;
      } else if (response.data && typeof response.data === 'object') {
        if (Array.isArray(response.data.content)) {
          categoriesArray = response.data.content;
        } else {
          console.warn('Unexpected response data structure:', response.data);
        }
      }
      
      console.log('Categories array to set:', categoriesArray);
      console.log('Number of categories:', categoriesArray.length);
      
      setCategories(categoriesArray);
      
      if (categoriesArray.length === 0) {
        console.warn('⚠️ No categories found! Database might be empty.');
      } else {
        console.log('✓ Categories fetched successfully:', categoriesArray.length, 'categories');
      }
    } catch (err) {
      console.error('❌ Failed to fetch categories:', err.message);
      console.error('Error response:', err.response?.data);
      console.error('Error status:', err.response?.status);
      console.error('Full error:', err);
      setCategories([]);
    }
  };

  // Hook must be called before any early returns - fetch categories on component mount
  useEffect(() => {
    console.log('Component mounted, fetching categories...');
    fetchCategories();
  }, []);

  // Fetch products when auth is loaded
  useEffect(() => {
    if (!authLoading) {
      console.log('Auth loaded, fetching products...');
      fetchProducts();
    }
  }, [authLoading]);

  const isAdmin = user?.role === 'ADMIN';

  // Show loading while auth is being checked
  if (authLoading) {
    return <LoadingSpinner />;
  }

  // Check if user is admin
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You do not have permission to access this page.</p>
        </div>
      </div>
    );
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      // Convert string categoryId to number if it's not empty
      const productData = {
        ...formData,
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      console.log('Creating product with data:', productData);
      const response = await productService.createProduct(productData);
      console.log('Product creation response:', response);
      
      const newProduct = response.data;
      console.log('New product data:', newProduct);
      
      // Add the newly created product to the beginning of the list
      if (newProduct && newProduct.productId) {
        setProducts((prevProducts) => [newProduct, ...prevProducts]);
        console.log('Product added to local state');
      }
      
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        categoryId: '',
        imageUrl: '',
      });
      setShowForm(false);
      alert('Product added successfully!');
    } catch (err) {
      alert('Failed to add product');
      console.error('Error creating product:', err);
      console.error('Error response:', err.response?.data);
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      const productData = {
        ...formData,
        categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
      };
      console.log('Updating product:', editingProduct.productId, 'with data:', productData);
      const response = await productService.updateProduct(editingProduct.productId, productData);
      console.log('Product update response:', response);
      
      const updatedProduct = response.data;
      
      // Update the product in the list
      if (updatedProduct && updatedProduct.productId) {
        setProducts((prevProducts) =>
          prevProducts.map((p) =>
            p.productId === editingProduct.productId ? updatedProduct : p
          )
        );
        console.log('Product updated in local state');
      }
      
      setFormData({
        name: '',
        description: '',
        price: '',
        stock: '',
        categoryId: '',
        imageUrl: '',
      });
      setEditingProduct(null);
      setShowForm(false);
      alert('Product updated successfully!');
    } catch (err) {
      alert('Failed to update product');
      console.error('Error updating product:', err);
      console.error('Error response:', err.response?.data);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      categoryId: product.category?.categoryId || '',
      imageUrl: product.imageUrl || '',
    });
    setShowForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productService.deleteProduct(id);
        fetchProducts();
        alert('Product deleted successfully!');
      } catch (err) {
        alert('Failed to delete product');
        console.error(err);
      }
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      stock: '',
      categoryId: '',
      imageUrl: '',
    });
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">Access Denied</h1>
          <p className="text-gray-600">You do not have permission to access this page.</p>
        </div>
      </div>
    );
  }

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800">Manage Products</h1>
            <button
              onClick={() => setShowForm(true)}
              className="bg-green-500 text-white px-6 py-2 rounded-lg font-bold hover:bg-green-600 transition"
            >
              + Add Product
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
              {error}
            </div>
          )}

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl max-h-96 overflow-y-auto">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h2>

                <form onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Product Name */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Product Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* Price */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleFormChange}
                        step="0.01"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* Stock */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Stock</label>
                      <input
                        type="number"
                        name="stock"
                        value={formData.stock}
                        onChange={handleFormChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    {/* Category */}
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
                      <select
                        name="categoryId"
                        value={formData.categoryId}
                        onChange={handleFormChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                      >
                        <option value="">
                          {categories.length === 0 ? 'No categories available' : 'Select Category'}
                        </option>
                        {categories.length > 0 && categories.map((category) => (
                          <option key={category.categoryId} value={category.categoryId}>
                            {category.name}
                          </option>
                        ))}
                      </select>
                      {categories.length === 0 && (
                        <p className="text-red-500 text-xs mt-1">⚠️ No categories found. Please add categories first.</p>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleFormChange}
                      rows="3"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Image URL */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
                    <input
                      type="url"
                      name="imageUrl"
                      value={formData.imageUrl}
                      onChange={handleFormChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-bold hover:bg-blue-700 transition"
                    >
                      {editingProduct ? 'Update Product' : 'Add Product'}
                    </button>
                    <button
                      type="button"
                      onClick={handleCloseForm}
                      className="flex-1 bg-gray-400 text-white py-2 rounded-lg font-bold hover:bg-gray-500 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Products Table */}
          <div className="bg-white rounded-lg shadow-md overflow-x-auto">
            {products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">No products yet.</p>
              </div>
            ) : (
              <table className="w-full">
                <thead className="bg-gray-100 border-b border-gray-300">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Price</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Stock</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Category</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr key={product.productId} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-800">{product.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">${product.price}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{product.stock}</td>
                      <td className="px-6 py-4 text-sm text-gray-800">{product.category?.name || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm space-x-2">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="text-blue-600 hover:text-blue-800 font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product.productId)}
                          className="text-red-600 hover:text-red-800 font-semibold"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    );
}
