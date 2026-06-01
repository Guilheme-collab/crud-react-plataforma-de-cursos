import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const trilhasService = {
  findAll: async () => (await api.get('/trilhas')).data,
  findById: async (id: string) => (await api.get(`/trilhas/${id}`)).data,
  create: async (data: any) => (await api.post('/trilhas', data)).data,
  update: async (id: string, data: any) => (await api.put(`/trilhas/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/trilhas/${id}`)).data,
};
