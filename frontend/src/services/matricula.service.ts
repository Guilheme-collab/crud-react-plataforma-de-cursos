import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const matriculasService = {
  findAll: async () => (await api.get('/matriculas')).data,
  findById: async (id: string) => (await api.get(`/matriculas/${id}`)).data,
  create: async (data: any) => (await api.post('/matriculas', data)).data,
  update: async (id: string, data: any) => (await api.put(`/matriculas/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/matriculas/${id}`)).data,
};
