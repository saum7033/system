import axios from 'axios';

const BASE = '/api';

const api = axios.create({
  baseURL: BASE,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const msg = err?.response?.data?.message || err.message || 'Network error';
    return Promise.reject(new Error(msg));
  }
);

export const orderItemsApi = {
  getAll:    ()        => api.get('/order-items').then(r => r.data.data || []),
  createOne: (dto)     => api.post('/order-items', dto).then(r => r.data.data),
  update:    (id, dto) => api.put(`/order-items/${id}`, dto).then(r => r.data.data),
  deleteOne: (id)      => api.delete(`/order-items/${id}`).then(r => r.data),
  deleteAll: ()        => api.delete('/order-items').then(r => r.data),
  preview: (file) => {
    const form = new FormData();
    form.append('file', file);
    return axios.post(`${BASE}/order-items/preview`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data.data || []);
  },
  bulkSave: (rows) => api.post('/order-items/bulk', rows).then(r => r.data.data || []),
};

export const orderSummariesApi = {
  getAll:    ()        => api.get('/order-summaries').then(r => r.data.data || []),
  createOne: (dto)     => api.post('/order-summaries', dto).then(r => r.data.data),
  update:    (id, dto) => api.put(`/order-summaries/${id}`, dto).then(r => r.data.data),
  deleteOne: (id)      => api.delete(`/order-summaries/${id}`).then(r => r.data),
  deleteAll: ()        => api.delete('/order-summaries').then(r => r.data),
  preview: (file) => {
    const form = new FormData();
    form.append('file', file);
    return axios.post(`${BASE}/order-summaries/preview`, form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data.data || []);
  },
  bulkSave: (rows) => api.post('/order-summaries/bulk', rows).then(r => r.data.data || []),
};