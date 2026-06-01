import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const planosService = {
  findAll: async () => (await api.get('/planos')).data,
  findById: async (id: string) => (await api.get(`/planos/${id}`)).data,
  create: async (data: any) => (await api.post('/planos', data)).data,
  update: async (id: string, data: any) => (await api.put(`/planos/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/planos/${id}`)).data,
};
