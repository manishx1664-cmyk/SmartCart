import React, { createContext, useState, useCallback, useEffect } from 'react';
import { cartService } from '../services/cartService';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  // Fetch cart items on mount and when auth state changes
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setIsFetching(true);
        console.log('Fetching cart on app mount...');
        const response = await cartService.getCart();
        console.log('Initial cart response:', response);
        console.log('Initial cart data:', response.data);
        if (response.data) {
          // Backend returns { cartId, items: [...] }
          const items = response.data.items || [];
          console.log('Initial cart items:', items);
          console.log('Initial cart items length:', items.length);
          setCartItems(items);
          setError(null);
        }
      } catch (err) {
        console.error('Failed to fetch cart:', err);
        // Set cart items to empty on auth/permission errors
        if (err.response?.status === 401 || err.response?.status === 403) {
          console.log('Auth error when fetching cart');
          setCartItems([]);
          setError(null); // Don't show error for auth issues on initial load
        } else {
          setError('Failed to load cart');
        }
      } finally {
        setIsFetching(false);
      }
    };

    fetchCart();
  }, []);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    try {
      setIsUpdating(true);
      console.log('Adding to cart:', { productId, quantity });
      const response = await cartService.addToCart({ productId, quantity });
      
      console.log('Cart API Response:', response);
      console.log('Response Data:', response.data);
      
      if (response.data) {
        // Backend returns { cartId, items: [...] }
        const items = response.data.items || [];
        console.log('Extracted items:', items);
        console.log('Items count:', items.length);
        setCartItems(items);
        setError(null);
      }
      
      return { success: true, data: response.data };
    } catch (err) {
      console.error('Error adding to cart:', err);
      const status = err.response?.status;
      const message = err.response?.data?.message || 'Failed to add to cart';
      
      // Handle authentication errors separately
      if (status === 401 || status === 403) {
        return { success: false, error: message, needsAuth: true };
      }
      
      setError(message);
      return { success: false, error: message };
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const removeFromCart = useCallback(async (cartItemId) => {
    try {
      setIsUpdating(true);
      console.log('Removing from cart:', cartItemId);
      const response = await cartService.removeFromCart(cartItemId);
      
      console.log('Remove response:', response.data);
      
      if (response.data) {
        const items = response.data.items || [];
        console.log('Updated items after remove:', items);
        setCartItems(items);
        setError(null);
      }
      
      return { success: true };
    } catch (err) {
      console.error('Error removing from cart:', err);
      const errorMessage = err.response?.data?.message || 'Failed to remove item';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const updateQuantity = useCallback(async (cartItemId, quantity) => {
    try {
      setIsUpdating(true);
      console.log('Updating quantity:', { cartItemId, quantity });
      const response = await cartService.updateCartItem(cartItemId, quantity);
      
      console.log('Update response:', response.data);
      
      if (response.data) {
        const items = response.data.items || [];
        console.log('Updated items after quantity change:', items);
        setCartItems(items);
        setError(null);
      }
      
      return { success: true };
    } catch (err) {
      console.error('Error updating quantity:', err);
      const errorMessage = err.response?.data?.message || 'Failed to update quantity';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setError(null);
  }, []);

  const refreshCart = useCallback(async () => {
    try {
      setIsUpdating(true);
      console.log('Refreshing cart...');
      const response = await cartService.getCart();
      
      console.log('Refresh cart response:', response.data);
      
      if (response.data) {
        const items = response.data.items || [];
        console.log('Cart items after refresh:', items);
        console.log('Total items count:', items.length);
        setCartItems(items);
        setError(null);
      }
    } catch (err) {
      console.error('Failed to refresh cart:', err);
      
      // Don't show error for auth issues
      if (err.response?.status !== 401 && err.response?.status !== 403) {
        setError('Failed to refresh cart');
      }
    } finally {
      setIsUpdating(false);
    }
  }, []);

  const cartCount = cartItems.length;

  const totalPrice = cartItems.reduce((total, item) => {
    if (item.product && item.product.price) {
      return total + (item.product.price * item.quantity);
    }
    return total;
  }, 0);

  const value = {
    cartItems,
    loading: isFetching || isUpdating,
    isFetching,
    isUpdating,
    error,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    refreshCart,
    cartCount,
    totalPrice,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

