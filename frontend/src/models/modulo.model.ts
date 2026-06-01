import { z } from "zod";
export interface IModulo {
  id?: string;
  cursoId: string;
  titulo: string;
  ordem: number;
}
export const moduloSchema = z.object({
  id: z.string().optional(),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  titulo: z.string().min(1, "Título é obrigatório").min(3, "Título deve ter pelo menos 3 caracteres"),
  ordem: z.coerce.number().min(1, "Ordem deve ser maior que 0")
});