import { z } from "zod";
export interface IUsuario {
  id?: string;
  nomeCompleto: string;
  email: string;
  senhaHash: string;
  dataCadastro?: string;
}
export const usuarioSchema = z.object({
  id: z.string().optional(),
  nomeCompleto: z.string().min(1, "Nome Completo é obrigatório").min(3, "Nome deve ter pelo menos 3 caracteres"),
  email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido (ex: usuario@gmail.com)"),
  senhaHash: z.string().min(1, "Senha é obrigatória").min(6, "Senha deve ter pelo menos 6 caracteres"),
  dataCadastro: z.string().optional()
});