import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const categoriasService = {
  findAll: async () => (await api.get('/categorias')).data,
  findById: async (id: string) => (await api.get(`/categorias/${id}`)).data,
  create: async (data: any) => (await api.post('/categorias', data)).data,
  update: async (id: string, data: any) => (await api.put(`/categorias/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/categorias/${id}`)).data,
};
