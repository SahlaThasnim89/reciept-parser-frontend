import axios from 'axios';

const api = axios.create({
  // This matches your Vite proxy!
  baseURL: '/api', 
  timeout: 10000,
});

// REQUEST Interceptor
api.interceptors.request.use(
  (config) => {
    // You could add an Auth Token here in the future
    // config.headers.Authorization = `Bearer ${token}`;
    console.log(`🚀 Request sent to: ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// RESPONSE Interceptor
api.interceptors.response.use(
  (response) => {
    // Axios wraps the data in a 'data' object. 
    // We can return just the data to keep our components clean.
    return response.data;
  },
  (error) => {
    // Handle global errors here
    if (error.response?.status === 404) {
      console.error("Resource not found");
    } else if (error.response?.status === 500) {
      alert("Server error! Please try again later.");
    }
    return Promise.reject(error);
  }
);

export default api;