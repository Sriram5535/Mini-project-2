import axios from 'axios';

const api = axios.create({
  baseURL: '/api/employees',
  headers: { 'Content-Type': 'application/json' },
});

export const getEmployees = () => api.get('/');
export const getEmployee = (id) => api.get(`/${id}`);
export const createEmployee = (data) => api.post('/', data);
export const updateEmployee = (id, data) => api.put(`/${id}`, data);
export const deleteEmployee = (id) => api.delete(`/${id}`);
