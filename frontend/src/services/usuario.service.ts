import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const usuariosService = {
  findAll: async () => (await api.get('/usuarios')).data,
  findById: async (id: string) => (await api.get(`/usuarios/${id}`)).data,
  create: async (data: any) => (await api.post('/usuarios', data)).data,
  update: async (id: string, data: any) => (await api.put(`/usuarios/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/usuarios/${id}`)).data,
};
