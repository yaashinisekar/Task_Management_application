import api from './axios';

export const registerUser = (payload) => api.post('/auth/register', payload).then((res) => res.data);
export const loginUser = (payload) => api.post('/auth/login', payload).then((res) => res.data);
export const refreshToken = () => api.post('/auth/refresh').then((res) => res.data).catch(() => null);
export const logoutUser = () => api.post('/auth/logout').then((res) => res.data);
