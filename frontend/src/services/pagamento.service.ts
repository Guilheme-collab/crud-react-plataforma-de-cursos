import axios from 'axios';

const api = axios.create({ baseURL: '/' });

export const pagamentosService = {
  findAll: async () => (await api.get('/pagamentos')).data,
  findById: async (id: string) => (await api.get(`/pagamentos/${id}`)).data,
  create: async (data: any) => (await api.post('/pagamentos', data)).data,
  update: async (id: string, data: any) => (await api.put(`/pagamentos/${id}`, data)).data,
  delete: async (id: string) => (await api.delete(`/pagamentos/${id}`)).data,
};
