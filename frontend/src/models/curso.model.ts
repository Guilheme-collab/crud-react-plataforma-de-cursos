import { z } from "zod";
export interface ICurso {
  id?: string;
  titulo: string;
  descricao?: string;
  instrutorId: string;
  categoriaId: string;
  nivel: string;
  dataPublicacao?: string;
  aulas: number;
  horas: number;
}
export const cursoSchema = z.object({
  id: z.string().optional(),
  titulo: z.string().min(1, "Título é obrigatório").min(3, "Título deve ter pelo menos 3 caracteres (ex: React Avançado)"),
  descricao: z.string().optional(),
  instrutorId: z.string().min(1, "Instrutor é obrigatório (selecione um usuário)"),
  categoriaId: z.string().min(1, "Categoria é obrigatória (ex: Programação)"),
  nivel: z.string().min(1, "Nível é obrigatório (Iniciante, Intermediário ou Avançado)"),
  dataPublicacao: z.string().optional(),
  aulas: z.coerce.number().min(1, "Total de aulas deve ser maior que 0"),
  horas: z.coerce.number().min(1, "Total de horas deve ser maior que 0")
});