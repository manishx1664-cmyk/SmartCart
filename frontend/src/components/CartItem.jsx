import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import LoadingSpinner from './LoadingSpinner';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart, loading } = useContext(CartContext);
  
  // Use cartItemId or id, whichever is available
  const itemId = item.cartItemId || item.id;

  const handleQuantityChange = async (e) => {
    const newQuantity = parseInt(e.target.value);
    if (newQuantity > 0) {
      await updateQuantity(itemId, newQuantity);
    }
  };

  const handleRemove = async () => {
    await removeFromCart(itemId);
  };

  if (loading) return <LoadingSpinner />;

  if (!item.product) {
    return (
      <div className="flex gap-4 p-4 border rounded-lg bg-white shadow-sm">
        <p className="text-red-600">Invalid cart item data</p>
      </div>
    );
  }

  const itemTotal = item.product.price * item.quantity;

  return (
    <div className="flex gap-4 p-4 border rounded-lg bg-white shadow-sm">
      {/* Product Image */}
      <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center flex-shrink-0">
        {item.product.imageUrl ? (
          <img src={item.product.imageUrl} alt={item.product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-gray-400 text-3xl">📦</div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800">{item.product.name}</h3>
        <p className="text-gray-600 text-sm mb-2">{item.product.description}</p>

        {/* Price and Quantity */}
        <div className="flex items-center gap-4 mb-2">
          <span className="text-lg font-bold text-blue-600">${item.product.price}</span>
          <div className="flex items-center gap-2">
            <label htmlFor={`qty-${item.id}`} className="text-sm text-gray-600">Qty:</label>
            <select
              id={`qty-${item.id}`}
              value={item.quantity}
              onChange={handleQuantityChange}
              className="border rounded px-2 py-1 text-sm"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <option key={num} value={num}>{num}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Total */}
        <div className="text-sm font-semibold text-gray-700 mb-2">
          Total: ${itemTotal.toFixed(2)}
        </div>

        {/* Remove Button */}
        <button
          onClick={handleRemove}
          className="text-red-600 hover:text-red-800 text-sm font-semibold transition"
        >
          Remove from Cart
        </button>
      </div>
    </div>
  );
}
