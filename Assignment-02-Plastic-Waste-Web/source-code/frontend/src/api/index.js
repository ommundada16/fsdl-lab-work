import api from './axios';

export const signup = (data) => api.post('/auth/signup', data);
export const login = (data) => api.post('/auth/login', data);
export const verifyOtp = (data) => api.post('/auth/verify-otp', data);

export const getProfile = () => api.get('/user/profile');
export const updateProfile = (data) => api.put('/user/update', data);

export const schedulePickup = (data) => api.post('/pickup/schedule', data);
export const getUserPickups = () => api.get('/pickup/user');
export const getPickupById = (id) => api.get(`/pickup/${id}`);
export const updatePickupStatus = (id, data) => api.put(`/pickup/${id}/status`, data);

export const getProducts = (params) => api.get('/products', { params });
export const getProductById = (id) => api.get(`/products/${id}`);

export const getCart = () => api.get('/cart');
export const addToCart = (productId) => api.post('/cart', { productId });
export const removeFromCart = (id) => api.delete(`/cart/${id}`);
export const redeemCart = () => api.post('/cart/redeem');
