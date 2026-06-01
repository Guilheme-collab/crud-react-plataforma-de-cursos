import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const aulasService = {
  findAll: async () => (await api.get('/aulas')).data,
  findById: async (id: string) => (await api.get(`/aulas/${id}`)).data,
  create: async (data: any) => (await api.post('/aulas', data)).data,
  update: async (id: string, data: any) => (await api.put(`/aulas/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/aulas/${id}`)).data,
};
