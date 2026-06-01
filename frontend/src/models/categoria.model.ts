import { z } from "zod";
export interface ICategoria {
  id?: string;
  nome: string;
  descricao?: string;
}
export const categoriaSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, "Nome é obrigatório (ex: Programação, Design)"),
  descricao: z.string().optional()
});