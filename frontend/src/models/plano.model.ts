import { z } from "zod";
export interface IPlano {
  id?: string;
  nome: string;
  descricao?: string;
  preco: number;
  duracaoMeses: number;
}
export const planoSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, "Nome é obrigatório (ex: Plano Básico)").min(3, "Nome deve ter pelo menos 3 caracteres"),
  descricao: z.string().optional(),
  preco: z.coerce.number().min(0.01, "Preço deve ser maior que R$ 0"),
  duracaoMeses: z.coerce.number().min(1, "Duração deve ser pelo menos 1 mês")
});