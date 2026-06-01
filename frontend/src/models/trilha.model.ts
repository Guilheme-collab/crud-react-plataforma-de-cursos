import { z } from "zod";
export interface ITrilha {
  id?: string;
  titulo: string;
  descricao?: string;
  categoriaId: string;
  cursoId: string; // Curso principal
}
export const trilhaSchema = z.object({
  id: z.string().optional(),
  titulo: z.string().min(1, "Título é obrigatório"),
  descricao: z.string().optional(),
  categoriaId: z.string().min(1, "Categoria é obrigatória"),
  cursoId: z.string().min(1, "Curso Principal é obrigatório")
});