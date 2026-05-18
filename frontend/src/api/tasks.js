import api from './axios';

export const fetchTasks = (filters = {}) => api.get('/tasks', { params: filters }).then((res) => res.data.tasks);
export const fetchTask = (id) => api.get(`/tasks/${id}`).then((res) => res.data.task);
export const createTask = (payload) => api.post('/tasks', payload).then((res) => res.data.task);
export const updateTask = (id, payload) => api.put(`/tasks/${id}`, payload).then((res) => res.data.task);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
