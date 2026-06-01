import { z } from "zod";
export interface IProgresso {
  id?: string;
  usuarioId: string;
  aulaId: string;
  status: string;
  dataConclusao?: string;
}
export const progresso_aulaSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório (selecione um usuário)"),
  aulaId: z.string().min(1, "Aula é obrigatória (selecione uma aula)"),
  status: z.string().min(1, "Status é obrigatório (Concluído ou Em Andamento)"),
  dataConclusao: z.string().optional()
});