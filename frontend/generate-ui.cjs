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
  const dir = path.join(pagesDir, ent.plural + 'Pages');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const indexCode = 'import { useEffect, useState } from "react";\\n' +
    'import type { I' + ent.name + ' } from "../../models/' + ent.lower + '.model";\\n' +
    'import { ' + ent.lower + 'Schema } from "../../models/' + ent.lower + '.model";\\n' +
    'import { ' + ent.plural.toLowerCase() + 'Service } from "../../services/' + ent.lower + '.service";\\n' +
    'import { ' + ent.name + 'Form } from "./' + ent.name + 'Form";\\n' +
    'import { ' + ent.name + 'Table } from "./' + ent.name + 'Table";\\n\\n' +
    'export const ' + ent.plural + 'Pages = () => {\\n' +
    '  const [item, setItem] = useState<I' + ent.name + ' | null>(null);\\n' +
    '  const [lista, setLista] = useState<I' + ent.name + '[]>([]);\\n' +
    '  const [errors, setErrors] = useState<Record<string, string>>({});\\n' +
    '  const [keyReiniciar, setKeyReiniciar] = useState(0);\\n\\n' +
    '  const carregarDados = async () => {\\n' +
    '    try {\\n' +
    '      const dados = await ' + ent.plural.toLowerCase() + 'Service.findAll();\\n' +
    '      setLista(dados);\\n' +
    '    } catch (error) {\\n' +
    '      console.error("Erro ao carregar:", error);\\n' +
    '    }\\n' +
    '  };\\n\\n' +
    '  useEffect(() => { carregarDados(); }, []);\\n\\n' +
    '  const validar = (data: I' + ent.name + '): I' + ent.name + ' | null => {\\n' +
    '    setErrors({});\\n' +
    '    const result = ' + ent.lower + 'Schema.safeParse(data);\\n' +
    '    if (!result.success) {\\n' +
    '      const errosFormatados: Record<string, string> = {};\\n' +
    '      result.error.issues.forEach((err) => {\\n' +
    '        if (err.path[0]) errosFormatados[err.path[0] as string] = err.message;\\n' +
    '      });\\n' +
    '      setErrors(errosFormatados);\\n' +
    '      return null;\\n' +
    '    }\\n' +
    '    return result.data;\\n' +
    '  };\\n\\n' +
    '  const handleSave = async (data: I' + ent.name + ') => {\\n' +
    '    const validado = validar(data);\\n' +
    '    if (!validado) return;\\n\\n' +
    '    try {\\n' +
    '      if (validado.id && validado.id.trim() !== "") {\\n' +
    '        await ' + ent.plural.toLowerCase() + 'Service.update(validado.id, validado);\\n' +
    '        setLista(lista.map(t => t.id === validado.id ? validado : t));\\n' +
    '      } else {\\n' +
    '        const novo = await ' + ent.plural.toLowerCase() + 'Service.create(validado);\\n' +
    '        setLista([...lista, novo]);\\n' +
    '      }\\n' +
    '      setItem(null);\\n' +
    '      setErrors({});\\n' +
    '      setKeyReiniciar(prev => prev + 1);\\n' +
    '    } catch (error) {\\n' +
    '      console.error("Erro ao salvar:", error);\\n' +
    '    }\\n' +
    '  };\\n\\n' +
    '  const handleDelete = async (id: string) => {\\n' +
    '    try {\\n' +
    '      await ' + ent.plural.toLowerCase() + 'Service.delete(id);\\n' +
    '      setLista(lista.filter(t => t.id !== id));\\n' +
    '    } catch (error) {\\n' +
    '      console.error("Erro ao excluir:", error);\\n' +
    '    }\\n' +
    '  };\\n\\n' +
    '  return (\\n' +
    '    <div className="container-fluid mt-4 px-4">\\n' +
    '      <h3 className="mb-3 border-bottom pb-2">' + ent.plural + '</h3>\\n' +
    '      <div className="row">\\n' +
    '        <div className="col-lg-4 col-md-5 mb-4">\\n' +
    '          <' + ent.name + 'Form\\n' +
    '            key={item ? item.id : "new-" + keyReiniciar}\\n' +
    '            item={item}\\n' +
    '            onSave={handleSave}\\n' +
    '            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}\\n' +
    '            errors={errors}\\n' +
    '          />\\n' +
    '        </div>\\n' +
    '        <div className="col-lg-8 col-md-7">\\n' +
    '          <' + ent.name + 'Table\\n' +
    '            items={lista}\\n' +
    '            onEdit={(i) => { setItem(i); setErrors({}); }}\\n' +
    '            onDelete={handleDelete}\\n' +
    '            itemEmEdicao={item}\\n' +
    '          />\\n' +
    '        </div>\\n' +
    '      </div>\\n' +
    '    </div>\\n' +
    '  );\\n' +
    '};';

  const formFields = ent.fields.map(f => 
    '        <div className="mb-3">\\n' +
    '          <label className="form-label fw-bold text-secondary">' + f.charAt(0).toUpperCase() + f.slice(1) + '</label>\\n' +
    '          <input\\n' +
    '            type="text"\\n' +
    '            name="' + f + '"\\n' +
    '            className={"form-control border-2 " + (errors.' + f + ' ? "is-invalid border-danger" : "border-light-subtle")}\\n' +
    '            value={formData.' + f + ' || ""}\\n' +
    '            onChange={handleChange}\\n' +
    '          />\\n' +
    '          {errors.' + f + ' && <div className="invalid-feedback fw-bold">{errors.' + f + '}</div>}\\n' +
    '        </div>'
  ).join('\\n');

  const formCode = 'import { useState, useEffect } from "react";\\n' +
    'import type { I' + ent.name + ' } from "../../models/' + ent.lower + '.model";\\n\\n' +
    'interface Props {\\n' +
    '  item: I' + ent.name + ' | null;\\n' +
    '  onSave: (data: I' + ent.name + ') => void;\\n' +
    '  onCancel: () => void;\\n' +
    '  errors: Record<string, string>;\\n' +
    '}\\n\\n' +
    'export const ' + ent.name + 'Form = ({ item, onSave, onCancel, errors }: Props) => {\\n' +
    '  const [formData, setFormData] = useState<Partial<I' + ent.name + '>>({});\\n\\n' +
    '  useEffect(() => {\\n' +
    '    if (item) setFormData(item);\\n' +
    '    else setFormData({});\\n' +
    '  }, [item]);\\n\\n' +
    '  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {\\n' +
    '    setFormData({ ...formData, [e.target.name]: e.target.value });\\n' +
    '  };\\n\\n' +
    '  return (\\n' +
    '    <div className="card shadow-lg border-0 rounded-3">\\n' +
    '      <div className="card-header bg-dark text-white rounded-top-3">\\n' +
    '        <h5 className="card-title mb-0 fw-bold">{item ? "Editar" : "Novo"} Cadastro</h5>\\n' +
    '      </div>\\n' +
    '      <div className="card-body bg-light">\\n' +
    '        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as I' + ent.name + '); }}>\\n' +
    formFields + '\\n' +
    '          <div className="d-flex gap-2 mt-4">\\n' +
    '            <button type="submit" className="btn btn-primary w-100 fw-bold shadow-sm">Salvar Registro</button>\\n' +
    '            {item && <button type="button" className="btn btn-outline-secondary w-100 fw-bold" onClick={onCancel}>Cancelar Edição</button>}\\n' +
    '          </div>\\n' +
    '        </form>\\n' +
    '      </div>\\n' +
    '    </div>\\n' +
    '  );\\n' +
    '};';

  const ths = ent.headers.map(h => '<th>' + h + '</th>').join('');
  const tds = ent.fields.slice(0, ent.headers.length).map(f => '<td>{item.' + f + '}</td>').join('');

  const tableCode = 'import { useState } from "react";\\n' +
    'import type { I' + ent.name + ' } from "../../models/' + ent.lower + '.model";\\n\\n' +
    'interface Props {\\n' +
    '  items: I' + ent.name + '[];\\n' +
    '  onEdit: (item: I' + ent.name + ') => void;\\n' +
    '  onDelete: (id: string) => void;\\n' +
    '  itemEmEdicao: I' + ent.name + ' | null;\\n' +
    '}\\n\\n' +
    'export const ' + ent.name + 'Table = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {\\n' +
    '  const [paginaAtual, setPaginaAtual] = useState(1);\\n' +
    '  const itensPorPagina = 5;\\n' +
    '  \\n' +
    '  const idxUltimo = paginaAtual * itensPorPagina;\\n' +
    '  const idxPrimeiro = idxUltimo - itensPorPagina;\\n' +
    '  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);\\n' +
    '  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;\\n\\n' +
    '  return (\\n' +
    '    <div className="card shadow border-0 rounded-3">\\n' +
    '      <div className="card-header bg-white border-bottom">\\n' +
    '        <h5 className="mb-0 fw-bold text-dark">Listagem de Dados</h5>\\n' +
    '      </div>\\n' +
    '      <div className="card-body p-0">\\n' +
    '        <div className="table-responsive">\\n' +
    '          <table className="table table-hover align-middle mb-0">\\n' +
    '            <thead className="table-light text-secondary">\\n' +
    '              <tr>\\n' +
    '                <th className="ps-4">ID</th>\\n' +
    ths + '\\n' +
    '                <th className="text-center pe-4">Ações</th>\\n' +
    '              </tr>\\n' +
    '            </thead>\\n' +
    '            <tbody>\\n' +
    '              {items.length === 0 ? (\\n' +
    '                <tr><td colSpan={10} className="text-center py-5 text-muted">Nenhum registro encontrado no sistema.</td></tr>\\n' +
    '              ) : (\\n' +
    '                itensPaginados.map(item => (\\n' +
    '                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? "table-primary border-primary" : ""}>\\n' +
    '                    <td className="ps-4 fw-bold text-secondary">{item.id?.substring(0, 4)}</td>\\n' +
    tds + '\\n' +
    '                    <td className="text-center pe-4">\\n' +
    '                      <button className="btn btn-sm btn-light text-primary me-2 border shadow-sm" onClick={() => onEdit(item)}>\\n' +
    '                        <i className="bi bi-pencil-square"></i> Editar\\n' +
    '                      </button>\\n' +
    '                      <button className="btn btn-sm btn-light text-danger border shadow-sm" onClick={() => { if(confirm("Confirmar exclusão definitiva?")) onDelete(item.id!); }}>\\n' +
    '                        <i className="bi bi-trash"></i> Excluir\\n' +
    '                      </button>\\n' +
    '                    </td>\\n' +
    '                  </tr>\\n' +
    '                ))\\n' +
    '              )}\\n' +
    '            </tbody>\\n' +
    '          </table>\\n' +
    '        </div>\\n' +
    '        \\n' +
    '        {/* Paginação */}\\n' +
    '        {items.length > 0 && (\\n' +
    '          <div className="d-flex justify-content-between align-items-center p-3 bg-light border-top rounded-bottom-3">\\n' +
    '            <small className="text-secondary fw-semibold">Mostrando {idxPrimeiro + 1} a {Math.min(idxUltimo, items.length)} de {items.length} registros</small>\\n' +
    '            <div className="btn-group shadow-sm">\\n' +
    '              <button className="btn btn-sm btn-white border" disabled={paginaAtual === 1} onClick={() => setPaginaAtual(p => p - 1)}>\\n' +
    '                <i className="bi bi-chevron-left"></i> Anterior\\n' +
    '              </button>\\n' +
    '              <span className="btn btn-sm btn-primary px-3 fw-bold">{paginaAtual} de {totalPaginas}</span>\\n' +
    '              <button className="btn btn-sm btn-white border" disabled={paginaAtual >= totalPaginas} onClick={() => setPaginaAtual(p => p + 1)}>\\n' +
    '                Próximo <i className="bi bi-chevron-right"></i>\\n' +
    '              </button>\\n' +
    '            </div>\\n' +
    '          </div>\\n' +
    '        )}\\n' +
    '      </div>\\n' +
    '    </div>\\n' +
    '  );\\n' +
    '};';

  fs.writeFileSync(path.join(dir, 'index.tsx'), indexCode);
  fs.writeFileSync(path.join(dir, ent.name + 'Form.tsx'), formCode);
  fs.writeFileSync(path.join(dir, ent.name + 'Table.tsx'), tableCode);
});
console.log("Created 42 React files for 14 entities with Pagination, validation feedback, and split views.");
