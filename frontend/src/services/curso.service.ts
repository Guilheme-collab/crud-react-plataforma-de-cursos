import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const cursosService = {
  findAll: async () => (await api.get('/cursos')).data,
  findById: async (id: string) => (await api.get(`/cursos/${id}`)).data,
  create: async (data: any) => (await api.post('/cursos', data)).data,
  update: async (id: string, data: any) => (await api.put(`/cursos/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/cursos/${id}`)).data,
};
