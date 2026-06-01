import { z } from "zod";
export interface ICertificado {
  id?: string;
  usuarioId: string;
  cursoId: string;
  trilhaId?: string;
  codigo?: string;
  dataEmissao?: string;
}
export const certificadoSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório (selecione um usuário)"),
  cursoId: z.string().min(1, "Curso é obrigatório (selecione um curso)"),
  trilhaId: z.string().optional(),
  codigo: z.string().optional(),
  dataEmissao: z.string().optional()
});