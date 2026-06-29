import api from './axios';

const productApi = {
  // Get all products
  getAllProducts: async () => {
    const response = await api.get('/products');
    return response.data;
  },

  // Get product by ID
  getProductById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Add Product - Note: Multi-part form mapping in backend
  addProduct: async (productData, imageFile) => {
    const formData = new FormData();
    // Blob representing the JSON data
    const productBlob = new Blob([JSON.stringify(productData)], {
      type: 'application/json'
    });
    formData.append('product', productBlob);
    formData.append('imageFile', imageFile);

    const response = await api.post('/product', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Update Product - Note: Multi-part form mapping in backend
  updateProduct: async (id, productData, imageFile) => {
    const formData = new FormData();
    const productBlob = new Blob([JSON.stringify(productData)], {
      type: 'application/json'
    });
    formData.append('product', productBlob);
    if (imageFile) {
      formData.append('imageFile', imageFile);
    }

    const response = await api.put(`/product/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  },

  // Delete Product
  deleteProduct: async (id) => {
    const response = await api.delete(`/product/${id}`);
    return response.data;
  },

  // Search Products
  searchProducts: async (keyword) => {
    const response = await api.get('/products/search', {
      params: { keyword }
    });
    return response.data;
  }
};

export default productApi;
