import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const progressoService = {
  findAll: async () => (await api.get('/progresso_aulas')).data,
  findById: async (id: string) => (await api.get(`/progresso_aulas/${id}`)).data,
  create: async (data: any) => (await api.post('/progresso_aulas', data)).data,
  update: async (id: string, data: any) => (await api.put(`/progresso_aulas/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/progresso_aulas/${id}`)).data,
};
