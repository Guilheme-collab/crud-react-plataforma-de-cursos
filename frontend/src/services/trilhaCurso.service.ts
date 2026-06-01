import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const trilhaCursosService = {
  findAll: async () => (await api.get('/trilhas_cursos')).data,
  findById: async (id: string) => (await api.get(`/trilhas_cursos/${id}`)).data,
  create: async (data: any) => (await api.post('/trilhas_cursos', data)).data,
  update: async (id: string, data: any) => (await api.put(`/trilhas_cursos/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/trilhas_cursos/${id}`)).data,
};
