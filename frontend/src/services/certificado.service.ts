import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const certificadosService = {
  findAll: async () => (await api.get('/certificados')).data,
  findById: async (id: string) => (await api.get(`/certificados/${id}`)).data,
  create: async (data: any) => (await api.post('/certificados', data)).data,
  update: async (id: string, data: any) => (await api.put(`/certificados/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/certificados/${id}`)).data,
};
