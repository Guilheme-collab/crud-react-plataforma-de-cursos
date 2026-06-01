import { z } from "zod";
export interface IAula {
  id?: string;
  moduloId: string;
  titulo: string;
  tipo: string;
  url: string;
  duracao: number;
  ordem: number;
}
export const aulaSchema = z.object({
  id: z.string().optional(),
  moduloId: z.string().min(1, "Módulo é obrigatório"),
  titulo: z.string().min(1, "Título é obrigatório").min(3, "Título deve ter pelo menos 3 caracteres"),
  tipo: z.string().min(1, "Tipo é obrigatório (Vídeo, Texto ou Quiz)"),
  url: z.string().min(1, "URL é obrigatória").url("URL inválida (ex: https://example.com/video)"),
  duracao: z.coerce.number().min(1, "Duração deve ser maior que 0 minutos"),
  ordem: z.coerce.number().min(1, "Ordem deve ser maior que 0")
});