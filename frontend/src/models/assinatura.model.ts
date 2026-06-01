import { z } from "zod";
export interface IAssinatura {
  id?: string;
  usuarioId: string;
  planoId: string;
  dataInicio: string;
  dataFim: string;
}
export const assinaturaSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  planoId: z.string().min(1, "Plano é obrigatório"),
  dataInicio: z.string().min(1, "Data de Início é obrigatória"),
  dataFim: z.string().min(1, "Data de Fim é obrigatória")
});