import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartItem from '../components/CartItem';
import { CartContext } from '../context/CartContext';
import { orderService } from '../services/orderService';
import LoadingSpinner from '../components/LoadingSpinner';

export default function Cart() {
  const { cartItems, totalPrice, loading, error, clearCart, refreshCart } = useContext(CartContext);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    setIsCheckingOut(true);
    setCheckoutError(null);

    try {
      // Prepare order data
      const orderData = {
        items: cartItems.map((item) => ({
          productId: item.product.productId || item.product.id,
          quantity: item.quantity,
          price: item.product.price,
        })),
        totalAmount: totalPrice,
      };

      const response = await orderService.createOrder(orderData);
      
      // Clear cart after successful order
      clearCart();
      
      alert('Order placed successfully!');
      navigate(`/orders/${response.data.id}`, { state: { orderId: response.data.id } });
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to place order';
      setCheckoutError(errorMessage);
      console.error(err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">Shopping Cart</h1>
          <button
            onClick={refreshCart}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Refreshing...' : 'Refresh Cart'}
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {error}
          </div>
        )}

        {checkoutError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-8">
            {checkoutError}
          </div>
        )}

        {cartItems.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg">
            <p className="text-gray-600 text-lg mb-6">Your cart is empty</p>
            <button
              onClick={() => navigate('/products')}
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <CartItem key={item.cartItemId || item.id} item={item} />
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white p-6 rounded-lg shadow-md h-fit lg:sticky lg:top-20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6 border-b border-gray-200 pb-4">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping:</span>
                  <span className="text-green-600 font-semibold">Free</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Tax:</span>
                  <span>${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold text-gray-800 mb-6">
                <span>Total:</span>
                <span className="text-blue-600">${(totalPrice * 1.1).toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={isCheckingOut || cartItems.length === 0}
                className="w-full bg-green-500 text-white py-3 rounded-lg font-bold hover:bg-green-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isCheckingOut ? 'Processing...' : 'Proceed to Checkout'}
              </button>

              <button
                onClick={() => navigate('/products')}
                className="w-full mt-4 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                Continue Shopping
              </button>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-200 text-sm text-gray-600">
                <p className="mb-2">✅ Secure checkout with SSL encryption</p>
                <p className="mb-2">✅ Free shipping on orders over $50</p>
                <p>✅ 30-day money back guarantee</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
