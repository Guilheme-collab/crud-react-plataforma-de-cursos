import { z } from "zod";
export interface IMatricula {
  id?: string;
  usuarioId: string;
  cursoId: string;
  dataMatricula?: string;
  dataConclusao?: string;
}
export const matriculaSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  dataMatricula: z.string().optional(),
  dataConclusao: z.string().optional()
});