import api from './axios';

const cartApi = {
  // Add to cart
  addToCart: async (cartRequest) => {
    const response = await api.post('/cart/add', cartRequest);
    return response.data;
  },

  // Get cart by user ID
  getCartByUser: async (userId) => {
    const response = await api.get(`/cart/user/${userId}`);
    return response.data;
  },

  // Update cart item quantity
  updateQuantity: async (cartId, quantity) => {
    const response = await api.put(`/cart/${cartId}`, null, {
      params: { quantity }
    });
    return response.data;
  },

  // Remove cart item
  removeCartItem: async (cartId) => {
    const response = await api.delete(`/cart/${cartId}`);
    return response.data;
  },

  // Clear Cart - Helper logic: loops through all cart items and deletes them, since backend service clearCart is not exposed directly.
  clearCart: async (userId) => {
    // 1. Fetch current cart items
    const cartItems = await cartApi.getCartByUser(userId);
    // 2. Delete each cart item in parallel
    const deletePromises = cartItems.map(item => cartApi.removeCartItem(item.id));
    await Promise.all(deletePromises);
    return 'Cart Cleared Successfully';
  }
};

export default cartApi;
