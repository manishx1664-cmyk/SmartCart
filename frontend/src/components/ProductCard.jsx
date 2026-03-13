import React, { useContext, useState, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { ToastContext } from '../context/ToastContext';

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { addToCart, refreshCart } = useContext(CartContext);
  const { isAuthenticated } = useContext(AuthContext);
  const { showToast } = useContext(ToastContext);
  const [isAdding, setIsAdding] = useState(false);

  // Use productId from backend instead of id
  const productId = product.productId || product.id;

  const handleAddToCart = useCallback(async (e) => {
    e.stopPropagation();
    
    console.log('Add to cart clicked for product:', productId);
    console.log('Is authenticated:', isAuthenticated);
    
    // Check if user is authenticated
    if (!isAuthenticated) {
      console.log('Not authenticated, redirecting to login');
      // Redirect to login with return path
      navigate('/login', { 
        state: { returnTo: location.pathname, addToCartAfterLogin: { productId, quantity: 1 } } 
      });
      return;
    }

    setIsAdding(true);
    try {
      console.log('Calling addToCart with productId:', productId);
      const result = await addToCart(productId, 1);
      
      console.log('addToCart result:', result);
      
      if (result.success) {
        console.log('Add to cart successful');
        showToast('✓ Product added to cart!', 'success', 2000);
        // Refresh cart to ensure UI updates
        console.log('Refreshing cart...');
        await refreshCart();
        console.log('Cart refreshed, navigating to cart page');
        // Navigate to cart after successful add
        setTimeout(() => {
          navigate('/cart');
        }, 500);
      } else {
        console.log('Add to cart failed:', result.error);
        if (result.needsAuth) {
          // Redirect to login with return path
          navigate('/login', { 
            state: { returnTo: location.pathname, addToCartAfterLogin: { productId, quantity: 1 } } 
          });
        } else {
          showToast(`✕ ${result.error || 'Failed to add to cart'}`, 'error', 3000);
        }
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      showToast('✕ An error occurred while adding to cart', 'error', 3000);
    } finally {
      setIsAdding(false);
    }
  }, [productId, isAuthenticated, addToCart, refreshCart, navigate, location, showToast]);

  const handleViewDetails = useCallback(() => {
    navigate(`/products/${productId}`);
  }, [productId, navigate]);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition transform hover:scale-105 cursor-pointer" onClick={handleViewDetails}>
      {/* Product Image */}
      <div className="w-full h-48 bg-gray-200 flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400 text-4xl">📦</div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm line-clamp-2 mb-2">
          {typeof product.description === 'string' ? product.description : (typeof product.description === 'object' ? product.description?.name : 'No description')}
        </p>

        {/* Price and Stock */}
        <div className="flex justify-between items-center mb-4">
          <span className="text-2xl font-bold text-blue-600">${product.price}</span>
          <span className={`text-sm font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleViewDetails}
            className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
          >
            View Details
          </button>
          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0 || isAdding}
            className="flex-1 bg-green-500 text-white py-2 rounded hover:bg-green-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isAdding ? (
              <>
                <span className="animate-spin">⏳</span>
                <span>Adding...</span>
              </>
            ) : (
              'Add to Cart'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
