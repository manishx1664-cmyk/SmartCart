import React, { useEffect, useState, useContext, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { productService } from '../services/productService';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, refreshCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productService.getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product details');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = useCallback(async () => {
    // Check if user is authenticated
    if (!isAuthenticated) {
      // Redirect to login with return path
      navigate('/login', { 
        state: { 
          returnTo: location.pathname, 
          addToCartAfterLogin: { 
            productId: product.productId || product.id, 
            quantity 
          } 
        } 
      });
      return;
    }

    setAddingToCart(true);
    try {
      // Handle both productId and id fields
      const productId = product.productId || product.id;
      const result = await addToCart(productId, quantity);

      if (result.success) {
        showToast(`✓ Added ${quantity} item(s) to cart!`, 'success', 2000);
        // Refresh cart to ensure UI updates
        await refreshCart();
        // Navigate to cart after successful add
        setTimeout(() => {
          navigate('/cart');
        }, 500);
      } else {
        if (result.needsAuth) {
          // Redirect to login with return path
          navigate('/login', { 
            state: { 
              returnTo: location.pathname, 
              addToCartAfterLogin: { 
                productId: product.productId || product.id, 
                quantity 
              } 
            } 
          });
        } else {
          showToast(`✕ ${result.error || 'Failed to add to cart'}`, 'error', 3000);
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('✕ An error occurred while adding to cart', 'error', 3000);
    } finally {
      setAddingToCart(false);
    }
  }, [product, quantity, isAuthenticated, addToCart, refreshCart, navigate, location, showToast]);

  if (loading) return <LoadingSpinner />;

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-600 mb-4">{error || 'Product not found'}</h1>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate('/products')}
          className="mb-6 text-blue-600 hover:text-blue-800 font-semibold transition"
        >
          ← Back to Products
        </button>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Product Image */}
            <div className="flex items-center justify-center bg-gray-200 rounded-lg h-96">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded" />
              ) : (
                <div className="text-gray-400 text-6xl">📦</div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

              {/* Category */}
              <p className="text-sm text-gray-600 mb-4">
                Category: <span className="font-semibold text-gray-800">{typeof product.category === 'object' ? product.category?.name : product.category || 'Uncategorized'}</span>
              </p>

              {/* Description */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">${product.price}</span>
              </div>

              {/* Stock Status */}
              <div className="mb-6">
                <p className={`text-lg font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? `${product.stock} items in stock` : 'Out of stock'}
                </p>
              </div>

              {/* Quantity Selector */}
              {product.stock > 0 && (
                <div className="mb-6">
                  <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantity
                  </label>
                  <select
                    id="quantity"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value))}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  >
                    {Array.from({ length: Math.min(product.stock, 10) }, (_, i) => i + 1).map((num) => (
                      <option key={num} value={num}>
                        {num}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Add to Cart Button */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0 || addingToCart}
                className="w-full bg-green-500 text-white px-6 py-3 rounded-lg font-bold text-lg hover:bg-green-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {addingToCart ? 'Adding to cart...' : 'Add to Cart'}
              </button>

              {/* Additional Info */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Additional Information</h3>
                <ul className="space-y-2 text-gray-700">
                  <li><strong>SKU:</strong> {product.sku || 'N/A'}</li>
                  <li><strong>Brand:</strong> {product.brand || 'N/A'}</li>
                  <li><strong>Availability:</strong> Ships within 2-3 business days</li>
                  <li><strong>Return Policy:</strong> 30-day money back guarantee</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
