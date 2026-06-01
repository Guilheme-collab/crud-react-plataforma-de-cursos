import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const assinaturasService = {
  findAll: async () => (await api.get('/assinaturas')).data,
  findById: async (id: string) => (await api.get(`/assinaturas/${id}`)).data,
  create: async (data: any) => (await api.post('/assinaturas', data)).data,
  update: async (id: string, data: any) => (await api.put(`/assinaturas/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/assinaturas/${id}`)).data,
};
