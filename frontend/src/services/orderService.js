import api from './api';

export const orderService = {
  createOrder: (orderData) => {
    return api.post('/orders', orderData);
  },

  getAllOrders: () => {
    return api.get('/orders');
  },

  getOrderById: (id) => {
    return api.get(`/orders/${id}`);
  },

  cancellOrder: (id) => {
    return api.put(`/orders/${id}/cancel`);
  },

  getOrderStatus: (id) => {
    return api.get(`/orders/${id}/status`);
  },
};
