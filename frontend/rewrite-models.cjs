const fs = require('fs');
const path = require('path');

const modelsDir = path.join(__dirname, 'src', 'models');

const models = {
  usuario: `import { z } from "zod";
export interface IUsuario {
  id?: string;
  nomeCompleto: string;
  email: string;
  senhaHash?: string;
  dataCadastro?: string;
}
export const usuarioSchema = z.object({
  id: z.string().optional(),
  nomeCompleto: z.string().min(1, "Nome é obrigatório").min(3, "Nome muito curto"),
  email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido"),
  senhaHash: z.string().optional(), // Senha is only required on create, so we make it optional in schema and validate manually if needed
  dataCadastro: z.string().optional()
});`,

  categoria: `import { z } from "zod";
export interface ICategoria {
  id?: string;
  nome: string;
  descricao?: string;
}
export const categoriaSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, "Nome é obrigatório"),
  descricao: z.string().optional()
});`,

  curso: `import { z } from "zod";
export interface ICurso {
  id?: string;
  titulo: string;
  descricao?: string;
  instrutorId: string;
  categoriaId: string;
  nivel: string;
  data?: string;
  aulas: number;
  horas: number;
}
export const cursoSchema = z.object({
  id: z.string().optional(),
  titulo: z.string().min(1, "Título é obrigatório"),
  descricao: z.string().optional(),
  instrutorId: z.string().min(1, "Instrutor é obrigatório"),
  categoriaId: z.string().min(1, "Categoria é obrigatória"),
  nivel: z.string().min(1, "Nível é obrigatório"),
  data: z.string().optional(),
  aulas: z.coerce.number().default(0),
  horas: z.coerce.number().default(0)
});`,

  modulo: `import { z } from "zod";
export interface IModulo {
  id?: string;
  cursoId: string;
  titulo: string;
  ordem: number;
}
export const moduloSchema = z.object({
  id: z.string().optional(),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  titulo: z.string().min(1, "Título é obrigatório"),
  ordem: z.coerce.number().min(1, "Ordem é obrigatória")
});`,

  aula: `import { z } from "zod";
export interface IAula {
  id?: string;
  moduloId: string;
  titulo: string;
  tipo: string;
  url?: string;
  duracao: number;
  ordem: number;
}
export const aulaSchema = z.object({
  id: z.string().optional(),
  moduloId: z.string().min(1, "Módulo é obrigatório"),
  titulo: z.string().min(1, "Título é obrigatório"),
  tipo: z.string().min(1, "Tipo é obrigatório"),
  url: z.string().optional(),
  duracao: z.coerce.number().min(1, "Duração é obrigatória"),
  ordem: z.coerce.number().min(1, "Ordem é obrigatória")
});`,

  matricula: `import { z } from "zod";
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
});`,

  progresso_aula: `import { z } from "zod";
export interface IProgresso {
  id?: string;
  usuarioId: string;
  aulaId: string;
  status: string;
  dataAtualizacao?: string;
}
export const progresso_aulaSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  aulaId: z.string().min(1, "Aula é obrigatória"),
  status: z.string().min(1, "Status é obrigatório"),
  dataAtualizacao: z.string().optional()
});`,

  avaliacao: `import { z } from "zod";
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
  nota: z.coerce.number().min(1, "Nota é obrigatória").max(5),
  comentario: z.string().optional(),
  dataAvaliacao: z.string().optional()
});`,

  trilha: `import { z } from "zod";
export interface ITrilha {
  id?: string;
  titulo: string;
  descricao?: string;
  categoriaId: string;
  cursoId: string; // Curso principal
}
export const trilhaSchema = z.object({
  id: z.string().optional(),
  titulo: z.string().min(1, "Título é obrigatório"),
  descricao: z.string().optional(),
  categoriaId: z.string().min(1, "Categoria é obrigatória"),
  cursoId: z.string().min(1, "Curso Principal é obrigatório")
});`,

  trilhaCurso: `import { z } from "zod";
export interface ITrilhaCurso {
  id?: string;
  trilhaId: string;
  cursoId: string;
  ordem: number;
}
export const trilhaCursoSchema = z.object({
  id: z.string().optional(),
  trilhaId: z.string().min(1, "Trilha é obrigatória"),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  ordem: z.coerce.number().min(1, "Ordem é obrigatória")
});`,

  certificado: `import { z } from "zod";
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
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  cursoId: z.string().min(1, "Curso é obrigatório"),
  trilhaId: z.string().optional(),
  codigo: z.string().optional(),
  dataEmissao: z.string().optional()
});`,

  plano: `import { z } from "zod";
export interface IPlano {
  id?: string;
  nome: string;
  descricao?: string;
  preco: number;
  duracaoMeses: number;
}
export const planoSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(1, "Nome é obrigatório"),
  descricao: z.string().optional(),
  preco: z.coerce.number().min(0, "Preço inválido"),
  duracaoMeses: z.coerce.number().min(1, "Duração é obrigatória")
});`,

  assinatura: `import { z } from "zod";
export interface IAssinatura {
  id?: string;
  usuarioId: string;
  planoId: string;
  dataInicio?: string;
  dataFim?: string;
}
export const assinaturaSchema = z.object({
  id: z.string().optional(),
  usuarioId: z.string().min(1, "Usuário é obrigatório"),
  planoId: z.string().min(1, "Plano é obrigatório"),
  dataInicio: z.string().optional(),
  dataFim: z.string().optional()
});`,

  pagamento: `import { z } from "zod";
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
  valorPago: z.coerce.number().min(0, "Valor é obrigatório"),
  dataPagamento: z.string().optional(),
  metodo: z.string().min(1, "Método é obrigatório"),
  transacaoId: z.string().optional()
});`
};

for (const [name, content] of Object.entries(models)) {
  fs.writeFileSync(path.join(modelsDir, name + '.model.ts'), content.trim());
}
console.log("Models rewritten successfully.");
