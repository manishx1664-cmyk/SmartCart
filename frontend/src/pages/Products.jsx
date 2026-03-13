import React, { useEffect, useState, useRef, useCallback, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');
  const searchDebounceTimerRef = useRef(null);

  // Fetch categories on component mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await categoryService.getAllCategories();
        setCategories(response.data || []);
      } catch (err) {
        console.error('Failed to load categories:', err);
      }
    };
    fetchCategories();
  }, []);

  // Memoized fetch products to prevent re-creation
  const fetchProducts = useCallback(async (searchQuery, categoryFilter, currentPage, pageSize) => {
    try {
      setLoading(true);
      const params = { page: currentPage, size: pageSize };
      if (searchQuery) params.search = searchQuery;
      if (categoryFilter) params.categoryId = categoryFilter;

      const response = await productService.getAllProducts(params);
      // Backend returns Page<Product> with products in 'content' field
      const productsArray = response.data?.content || response.data || [];
      setProducts(Array.isArray(productsArray) ? productsArray : []);
      setTotalPages(response.data?.totalPages || 1);
    } catch (err) {
      setError('Failed to load products');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch products when pagination, search term, or category changes
  useEffect(() => {
    fetchProducts(searchTerm, filterCategory, page, size);
  }, [page, size, searchTerm, filterCategory, fetchProducts]);

  // Memoized search handler - prevents recreation on every render
  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
    setPage(0); // Reset to first page on new search
  }, []);

  // Memoized category filter handler
  const handleCategoryFilter = useCallback((e) => {
    setFilterCategory(e.target.value);
    setPage(0);
  }, []);

  // Memoized pagination handlers
  const handlePreviousPage = useCallback(() => {
    if (page > 0) setPage(page - 1);
  }, [page]);

  const handleNextPage = useCallback(() => {
    if (page < totalPages - 1) setPage(page + 1);
  }, [page, totalPages]);

  // Memoized search button handler
  const handleSearchClick = useCallback(() => {
    setPage(0); // Reset to first page when user clicks search
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8">Our Products</h1>

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow-md mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Search Products</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={searchTerm}
                  onChange={handleSearch}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSearchClick();
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
                />
                <button
                  onClick={handleSearchClick}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold"
                >
                  Search
                </button>
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                value={filterCategory}
                onChange={handleCategoryFilter}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category.categoryId} value={category.categoryId}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Items Per Page */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Items Per Page</label>
              <select
                value={size}
                onChange={(e) => {
                  setSize(parseInt(e.target.value));
                  setPage(0);
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              >
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="50">50</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {/* Products Grid */}
        {products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg">No products found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {products.map((product) => (
              <ProductCard key={product.productId || product.id} product={product} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center bg-white p-6 rounded-lg shadow-md">
            <button
              onClick={handlePreviousPage}
              disabled={page === 0}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Previous
            </button>

            <span className="text-gray-700 font-semibold">
              Page {page + 1} of {totalPages}
            </span>

            <button
              onClick={handleNextPage}
              disabled={page === totalPages - 1}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
