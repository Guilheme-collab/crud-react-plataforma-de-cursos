import { z } from "zod";
export interface ITrilhaCurso {
  id?: string;
  trilhaId: string;
  cursoId: string;
  ordem: number;
}
export const trilhaCursoSchema = z.object({
  id: z.string().optional(),
  trilhaId: z.string().min(1, "Trilha é obrigatória (selecione uma trilha)"),
  cursoId: z.string().min(1, "Curso é obrigatório (selecione um curso)"),
  ordem: z.coerce.number().min(1, "Ordem é obrigatória (deve ser maior que 0)")
});