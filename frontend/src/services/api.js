import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

export const getRestaurants = (params) => api.get('/restaurants', { params });
export const getRestaurantById = (id) => api.get(`/restaurants/${id}`);

// Updated to handle FormData with image
export const createRestaurant = (data) => api.post('/restaurants', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});

export const getMyRestaurants = () => api.get('/restaurants/me/own');
export const updateRestaurant = (id, data) => api.put(`/restaurants/${id}`, data);
export const deleteRestaurant = (id) => api.delete(`/restaurants/${id}`);

export const createMenuItem = (data) => api.post('/menu-items', data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const updateMenuItem = (id, data) => api.put(`/menu-items/${id}`, data, {
  headers: { 'Content-Type': 'multipart/form-data' }
});
export const deleteMenuItem = (id) => api.delete(`/menu-items/${id}`);

export const createReview = (data) => api.post('/reviews', data);

export const addFavorite = (restaurantId) => api.post(`/favorites/${restaurantId}`);
export const removeFavorite = (restaurantId) => api.delete(`/favorites/${restaurantId}`);
export const getMyFavorites = () => api.get('/favorites');

export const getPendingRestaurants = () => api.get('/admin/restaurants/pending');
export const approveRestaurant = (id) => api.patch(`/admin/restaurants/${id}/approve`);
export const rejectRestaurant = (id) => api.delete(`/admin/restaurants/${id}/reject`);

export default api;
