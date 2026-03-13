import api from './api';

export const cartService = {
  getCart: () => {
    return api.get('/cart');
  },

  addToCart: (cartData) => {
    return api.post('/cart/add', cartData);
  },

  updateCartItem: (cartItemId, quantity) => {
    return api.put('/cart/update', {
      cartItemId,
      quantity,
    });
  },

  removeFromCart: (cartItemId) => {
    return api.delete(`/cart/remove/${cartItemId}`);
  },

  clearCart: () => {
    // This would need backend support
    return api.delete('/cart');
  },
};
