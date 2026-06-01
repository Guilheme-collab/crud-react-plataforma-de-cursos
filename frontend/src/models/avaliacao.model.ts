import { z } from "zod";
export interface IAvaliacao {
  id?: string;
  usuarioId: string;
  cursoId: string;
  nota: number;
  comentario?: string;
  dataAvaliacao?: string;
}
export const avaliacaoSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  nota: z.coerce.number().min(1, "Nota deve estar entre 1 e 5").max(5, "Nota máxima é 5"),
  comentario: z.string().optional(),
  dataAvaliacao: z.string().optional()
});