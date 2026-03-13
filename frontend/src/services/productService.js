import api from './api';

export const productService = {
  getAllProducts: (params = {}) => {
    return api.get('/products', { params });
  },

  getProductById: (id) => {
    return api.get(`/products/${id}`);
  },

  createProduct: (productData) => {
    return api.post('/products', productData);
  },

  updateProduct: (id, productData) => {
    return api.put(`/products/${id}`, productData);
  },

  deleteProduct: (id) => {
    return api.delete(`/products/${id}`);
  },

  searchProducts: (query) => {
    return api.get('/products', { params: { search: query } });
  },

  getProductsByCategory: (category) => {
    return api.get('/products', { params: { category } });
  },
};
