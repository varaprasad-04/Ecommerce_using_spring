import api from './axios';

const userApi = {
  // Register User - Note: Backend uses PUT mapping for registration!
  register: async (userData) => {
    const response = await api.put('/users/register', userData);
    return response.data;
  },

  // Login User - Note: Backend returns a text string like "login success" or "Invalid email or password"
  login: async (loginData) => {
    const response = await api.post('/users/login', loginData);
    return response.data;
  },

  // Get all users
  getAllUsers: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  // Get user by ID
  getUserById: async (id) => {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  // Update user
  updateUser: async (userData) => {
    const response = await api.put('/users', userData);
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  }
};

export default userApi;
