import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const modulosService = {
  findAll: async () => (await api.get('/modulos')).data,
  findById: async (id: string) => (await api.get(`/modulos/${id}`)).data,
  create: async (data: any) => (await api.post('/modulos', data)).data,
  update: async (id: string, data: any) => (await api.put(`/modulos/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/modulos/${id}`)).data,
};
