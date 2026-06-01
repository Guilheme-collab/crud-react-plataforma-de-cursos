import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const avaliacoesService = {
  findAll: async () => (await api.get('/avaliacoes')).data,
  findById: async (id: string) => (await api.get(`/avaliacoes/${id}`)).data,
  create: async (data: any) => (await api.post('/avaliacoes', data)).data,
  update: async (id: string, data: any) => (await api.put(`/avaliacoes/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/avaliacoes/${id}`)).data,
};
