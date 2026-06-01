import { z } from "zod";
export interface IPagamento {
  id?: string;
  assinaturaId: string;
  valorPago: number;
  dataPagamento?: string;
  metodo: string;
  transacaoId?: string;
}
export const pagamentoSchema = z.object({
  id: z.string().optional(),
  assinaturaId: z.string().min(1, "Assinatura é obrigatória"),
  valorPago: z.coerce.number().min(0.01, "Valor deve ser maior que R$ 0"),
  dataPagamento: z.string().min(1, "Data do Pagamento é obrigatória"),
  metodo: z.string().min(1, "Método de Pagamento é obrigatório (Cartão, Boleto, PIX)"),
  transacaoId: z.string().optional()
});