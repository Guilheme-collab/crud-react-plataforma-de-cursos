const fs = require('fs');
const path = require('path');

const entities = [
  { name: 'Usuario', lower: 'usuario', plural: 'Usuarios', fields: ['nomeCompleto', 'email', 'senhaHash', 'dataCadastro'], headers: ['Nome', 'Email', 'Cadastro'] },
  { name: 'Categoria', lower: 'categoria', plural: 'Categorias', fields: ['nome', 'descricao'], headers: ['Nome', 'Descrição'] },
  { name: 'Curso', lower: 'curso', plural: 'Cursos', fields: ['titulo', 'descricao', 'instrutorId', 'categoriaId', 'nivel', 'dataPublicacao', 'totalAulas', 'totalHoras'], headers: ['Título', 'Instrutor', 'Categoria', 'Nível'] },
  { name: 'Modulo', lower: 'modulo', plural: 'Modulos', fields: ['cursoId', 'titulo', 'ordem'], headers: ['Curso', 'Título', 'Ordem'] },
  { name: 'Aula', lower: 'aula', plural: 'Aulas', fields: ['moduloId', 'titulo', 'tipoConteudo', 'urlConteudo', 'duracaoMinutos', 'ordem'], headers: ['Módulo', 'Título', 'Tipo', 'Duração'] },
  { name: 'Matricula', lower: 'matricula', plural: 'Matriculas', fields: ['usuarioId', 'cursoId', 'dataMatricula', 'dataConclusao'], headers: ['Usuário', 'Curso', 'Data Matrícula'] },
  { name: 'Progresso', lower: 'progresso', plural: 'Progresso', fields: ['usuarioId', 'aulaId', 'dataConclusao', 'status'], headers: ['Usuário', 'Aula', 'Status'] },
  { name: 'Avaliacao', lower: 'avaliacao', plural: 'Avaliacoes', fields: ['usuarioId', 'cursoId', 'nota', 'comentario', 'dataAvaliacao'], headers: ['Usuário', 'Curso', 'Nota', 'Data'] },
  { name: 'Trilha', lower: 'trilha', plural: 'Trilhas', fields: ['titulo', 'descricao', 'categoriaId'], headers: ['Título', 'Categoria'] },
  { name: 'TrilhaCurso', lower: 'trilhaCurso', plural: 'TrilhaCursos', fields: ['trilhaId', 'cursoId', 'ordem'], headers: ['Trilha', 'Curso', 'Ordem'] },
  { name: 'Certificado', lower: 'certificado', plural: 'Certificados', fields: ['usuarioId', 'cursoId', 'trilhaId', 'codigoVerificacao', 'dataEmissao'], headers: ['Usuário', 'Curso', 'Código', 'Data'] },
  { name: 'Plano', lower: 'plano', plural: 'Planos', fields: ['nome', 'descricao', 'preco', 'duracaoMeses'], headers: ['Nome', 'Preço', 'Duração'] },
  { name: 'Assinatura', lower: 'assinatura', plural: 'Assinaturas', fields: ['usuarioId', 'planoId', 'dataInicio', 'dataFim'], headers: ['Usuário', 'Plano', 'Início', 'Fim'] },
  { name: 'Pagamento', lower: 'pagamento', plural: 'Pagamentos', fields: ['assinaturaId', 'valorPago', 'dataPagamento', 'metodoPagamento', 'idTransacaoGateway'], headers: ['Assinatura', 'Valor', 'Data', 'Método'] }
];

const pagesDir = path.join(__dirname, 'src', 'pages');

entities.forEach(ent => {
  const dir = path.join(pagesDir, \`\${ent.plural}Pages\`);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  // --- INDEX.TSX ---
  const indexCode = \`import { useEffect, useState } from "react";
import type { I\${ent.name} } from "../../models/\${ent.lower}.model";
import { \${ent.lower}Schema } from "../../models/\${ent.lower}.model";
import { \${ent.plural.toLowerCase()}Service } from "../../services/\${ent.lower}.service";
import { \${ent.name}Form } from "./\${ent.name}Form";
import { \${ent.name}Table } from "./\${ent.name}Table";

export const \${ent.plural}Pages = () => {
  const [item, setItem] = useState<I\${ent.name} | null>(null);
  const [lista, setLista] = useState<I\${ent.name}[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const carregarDados = async () => {
    try {
      const dados = await \${ent.plural.toLowerCase()}Service.findAll();
      setLista(dados);
    } catch (error) {
      console.error("Erro ao carregar:", error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: I\${ent.name}): I\${ent.name} | null => {
    setErrors({});
    const result = \${ent.lower}Schema.safeParse(data);
    if (!result.success) {
      const errosFormatados: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) errosFormatados[err.path[0] as string] = err.message;
      });
      setErrors(errosFormatados);
      return null;
    }
    return result.data;
  };

  const handleSave = async (data: I\${ent.name}) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      if (validado.id && validado.id.trim() !== '') {
        await \${ent.plural.toLowerCase()}Service.update(validado.id, validado);
        setLista(lista.map(t => t.id === validado.id ? validado : t));
      } else {
        const novo = await \${ent.plural.toLowerCase()}Service.create(validado);
        setLista([...lista, novo]);
      }
      setItem(null);
      setErrors({});
      setKeyReiniciar(prev => prev + 1);
    } catch (error) {
      console.error("Erro ao salvar:", error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await \${ent.plural.toLowerCase()}Service.delete(id);
      setLista(lista.filter(t => t.id !== id));
    } catch (error) {
      console.error("Erro ao excluir:", error);
    }
  };

  return (
    <div className="container-fluid mt-4 px-4">
      <h3 className="mb-3 border-bottom pb-2">\${ent.plural}</h3>
      <div className="row">
        <div className="col-lg-4 col-md-5 mb-4">
          <\${ent.name}Form
            key={item ? item.id : \`new-\${keyReiniciar}\`}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
          />
        </div>
        <div className="col-lg-8 col-md-7">
          <\${ent.name}Table
            items={lista}
            onEdit={(i) => { setItem(i); setErrors({}); }}
            onDelete={handleDelete}
            itemEmEdicao={item}
          />
        </div>
      </div>
    </div>
  );
};\`;

  // --- FORM.TSX ---
  const formFields = ent.fields.map(f => \`
        <div className="mb-3">
          <label className="form-label">\${f.charAt(0).toUpperCase() + f.slice(1)}</label>
          <input
            type="text"
            name="\${f}"
            className={\`form-control \${errors.\${f} ? 'is-invalid' : ''}\`}
            value={formData.\${f} || ''}
            onChange={handleChange}
          />
          {errors.\${f} && <div className="invalid-feedback">{errors.\${f}}</div>}
        </div>\`).join('');

  const formCode = \`import { useState, useEffect } from "react";
import type { I\${ent.name} } from "../../models/\${ent.lower}.model";

interface Props {
  item: I\${ent.name} | null;
  onSave: (data: I\${ent.name}) => void;
  onCancel: () => void;
  errors: Record<string, string>;
}

export const \${ent.name}Form = ({ item, onSave, onCancel, errors }: Props) => {
  const [formData, setFormData] = useState<Partial<I\${ent.name}>>({});

  useEffect(() => {
    if (item) setFormData(item);
    else setFormData({});
  }, [item]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-primary text-white">
        <h5 className="card-title mb-0">{item ? 'Editar' : 'Novo'} Cadastro</h5>
      </div>
      <div className="card-body">
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as I\${ent.name}); }}>
          \${formFields}
          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-primary w-100">Salvar</button>
            {item && <button type="button" className="btn btn-secondary w-100" onClick={onCancel}>Cancelar</button>}
          </div>
        </form>
      </div>
    </div>
  );
};\`;

  // --- TABLE.TSX ---
  const ths = ent.headers.map(h => \`<th>\${h}</th>\`).join('');
  const tds = ent.fields.slice(0, ent.headers.length).map(f => \`<td>{item.\${f}}</td>\`).join('');

  const tableCode = \`import { useState } from "react";
import type { I\${ent.name} } from "../../models/\${ent.lower}.model";

interface Props {
  items: I\${ent.name}[];
  onEdit: (item: I\${ent.name}) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: I\${ent.name} | null;
}

export const \${ent.name}Table = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 5;
  
  const idxUltimo = paginaAtual * itensPorPagina;
  const idxPrimeiro = idxUltimo - itensPorPagina;
  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);
  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;

  return (
    <div className="card shadow-sm border-0">
      <div className="card-header bg-dark text-white">Listagem</div>
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-striped table-hover mb-0">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                \${ths}
                <th className="text-center">Ações</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={10} className="text-center py-4 text-muted">Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary' : ''}>
                    <td>{item.id?.substring(0, 4)}</td>
                    \${tds}
                    <td className="text-center">
                      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => onEdit(item)}>
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => { if(confirm('Tem certeza?')) onDelete(item.id!); }}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Paginação */}
        {items.length > 0 && (
          <div className="d-flex justify-content-between align-items-center p-3 border-top">
            <small className="text-muted">Mostrando {idxPrimeiro + 1} a {Math.min(idxUltimo, items.length)} de {items.length}</small>
            <div className="btn-group">
              <button className="btn btn-sm btn-outline-secondary" disabled={paginaAtual === 1} onClick={() => setPaginaAtual(p => p - 1)}>
                Anterior
              </button>
              <span className="btn btn-sm btn-light disabled">{paginaAtual} / {totalPaginas}</span>
              <button className="btn btn-sm btn-outline-secondary" disabled={paginaAtual >= totalPaginas} onClick={() => setPaginaAtual(p => p + 1)}>
                Próximo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};\`;

  fs.writeFileSync(path.join(dir, 'index.tsx'), indexCode);
  fs.writeFileSync(path.join(dir, \`\${ent.name}Form.tsx\`), formCode);
  fs.writeFileSync(path.join(dir, \`\${ent.name}Table.tsx\`), tableCode);
});

console.log("Created 42 React files for 14 entities with Pagination and split views.");
