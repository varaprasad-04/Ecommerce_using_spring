import axios from 'axios';

// Create an Axios instance that routes through the Vite proxy during development
// to completely bypass CORS issues.
const api = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  }
});

// Response interceptor for clean error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response || error.message);
    return Promise.reject(error);
  }
);

export default api;
