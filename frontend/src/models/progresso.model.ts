import { z } from "zod";
export interface IProgresso { id?: string; usuarioId: string; aulaId: string; dataConclusao: string; status: string; }
export const progressoSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  aulaId: z.string().min(1, "Aula é obrigatória"),
  dataConclusao: z.string().min(1, "Data é obrigatória"),
  status: z.string().min(1, "Status é obrigatório")
});