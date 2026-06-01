const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

const entities = [
  { 
    name: 'Usuario', lower: 'usuario', plural: 'Usuarios',
    fields: [
      { id: 'nomeCompleto', label: 'Nome Completo', type: 'text' },
      { id: 'email', label: 'E-mail', type: 'email' },
      { id: 'senhaHash', label: 'Senha', type: 'password' }
    ],
    headers: ['Nome', 'Email'],
    autoDate: 'dataCadastro',
    relations: []
  },
  {
    name: 'Categoria', lower: 'categoria', plural: 'Categorias',
    fields: [
      { id: 'nome', label: 'Nome da Categoria', type: 'text' },
      { id: 'descricao', label: 'Descrição', type: 'text' }
    ],
    headers: ['Nome', 'Descrição'],
    autoDate: null,
    relations: []
  },
  {
    name: 'Curso', lower: 'curso', plural: 'Cursos',
    fields: [
      { id: 'titulo', label: 'Título', type: 'text' },
      { id: 'descricao', label: 'Descrição', type: 'text' },
      { id: 'instrutorId', label: 'Instrutor', type: 'select', rel: 'usuario' },
      { id: 'categoriaId', label: 'Categoria', type: 'select', rel: 'categoria' },
      { id: 'nivel', label: 'Nível', type: 'select', options: ['Iniciante', 'Intermediário', 'Avançado'] },
      { id: 'aulas', label: 'Aulas', type: 'number' },
      { id: 'horas', label: 'Horas', type: 'number' }
    ],
    headers: ['Título', 'Nível', 'Categoria'],
    autoDate: 'data',
    relations: ['usuario', 'categoria']
  },
  {
    name: 'Modulo', lower: 'modulo', plural: 'Modulos',
    fields: [
      { id: 'cursoId', label: 'Curso', type: 'select', rel: 'curso' },
      { id: 'titulo', label: 'Título', type: 'text' },
      { id: 'ordem', label: 'Ordem', type: 'number' }
    ],
    headers: ['Título', 'Curso ID', 'Ordem'],
    autoDate: null,
    relations: ['curso']
  },
  {
    name: 'Aula', lower: 'aula', plural: 'Aulas',
    fields: [
      { id: 'moduloId', label: 'Módulo', type: 'select', rel: 'modulo' },
      { id: 'titulo', label: 'Título', type: 'text' },
      { id: 'tipo', label: 'Tipo', type: 'select', options: ['Vídeo', 'Texto', 'Quiz'] },
      { id: 'url', label: 'URL', type: 'text' },
      { id: 'duracao', label: 'Duração (min)', type: 'number' },
      { id: 'ordem', label: 'Ordem', type: 'number' }
    ],
    headers: ['Título', 'Tipo', 'Duração'],
    autoDate: null,
    relations: ['modulo']
  },
  {
    name: 'Matricula', lower: 'matricula', plural: 'Matriculas',
    fields: [
      { id: 'usuarioId', label: 'Usuário', type: 'select', rel: 'usuario' },
      { id: 'cursoId', label: 'Curso', type: 'select', rel: 'curso' }
    ],
    headers: ['Usuário', 'Curso', 'Data Matrícula'],
    autoDate: 'dataMatricula',
    relations: ['usuario', 'curso']
  },
  {
    name: 'Progresso', lower: 'progresso_aula', plural: 'Progresso',
    fields: [
      { id: 'usuarioId', label: 'Usuário', type: 'select', rel: 'usuario' },
      { id: 'aulaId', label: 'Aula', type: 'select', rel: 'aula' },
      { id: 'status', label: 'Status', type: 'select', options: ['Em Andamento', 'Concluído'] }
    ],
    headers: ['Usuário', 'Aula', 'Status'],
    autoDate: 'dataAtualizacao',
    relations: ['usuario', 'aula']
  },
  {
    name: 'Avaliacao', lower: 'avaliacao', plural: 'Avaliacoes',
    fields: [
      { id: 'usuarioId', label: 'Usuário', type: 'select', rel: 'usuario' },
      { id: 'cursoId', label: 'Curso', type: 'select', rel: 'curso' },
      { id: 'nota', label: 'Nota (1-5)', type: 'number' },
      { id: 'comentario', label: 'Comentário', type: 'text' }
    ],
    headers: ['Usuário', 'Curso', 'Nota'],
    autoDate: 'dataAvaliacao',
    relations: ['usuario', 'curso']
  },
  {
    name: 'Trilha', lower: 'trilha', plural: 'Trilhas',
    fields: [
      { id: 'titulo', label: 'Título', type: 'text' },
      { id: 'descricao', label: 'Descrição', type: 'text' },
      { id: 'categoriaId', label: 'Categoria', type: 'select', rel: 'categoria' },
      { id: 'cursoId', label: 'Curso Principal', type: 'select', rel: 'curso' }
    ],
    headers: ['Título', 'Categoria', 'Curso Principal'],
    autoDate: null,
    relations: ['categoria', 'curso']
  },
  {
    name: 'TrilhaCurso', lower: 'trilhaCurso', plural: 'TrilhaCursos',
    fields: [
      { id: 'trilhaId', label: 'Trilha', type: 'select', rel: 'trilha' },
      { id: 'cursoId', label: 'Curso', type: 'select', rel: 'curso' },
      { id: 'ordem', label: 'Ordem', type: 'number' }
    ],
    headers: ['Trilha', 'Curso', 'Ordem'],
    autoDate: null,
    relations: ['trilha', 'curso']
  },
  {
    name: 'Certificado', lower: 'certificado', plural: 'Certificados',
    fields: [
      { id: 'usuarioId', label: 'Usuário', type: 'select', rel: 'usuario' },
      { id: 'cursoId', label: 'Curso', type: 'select', rel: 'curso' },
      { id: 'trilhaId', label: 'Trilha (Opcional)', type: 'select', rel: 'trilha' }
    ],
    headers: ['Usuário', 'Curso', 'Código'],
    autoDate: 'dataEmissao',
    autoIdField: 'codigo',
    idPrefix: 'CERT-',
    relations: ['usuario', 'curso', 'trilha']
  },
  {
    name: 'Plano', lower: 'plano', plural: 'Planos',
    fields: [
      { id: 'nome', label: 'Nome', type: 'text' },
      { id: 'descricao', label: 'Descrição', type: 'text' },
      { id: 'preco', label: 'Preço (R$)', type: 'number' },
      { id: 'duracaoMeses', label: 'Duração (Meses)', type: 'number' }
    ],
    headers: ['Nome', 'Preço', 'Duração'],
    autoDate: null,
    relations: []
  },
  {
    name: 'Assinatura', lower: 'assinatura', plural: 'Assinaturas',
    fields: [
      { id: 'usuarioId', label: 'Usuário', type: 'select', rel: 'usuario' },
      { id: 'planoId', label: 'Plano', type: 'select', rel: 'plano' }
    ],
    headers: ['Usuário', 'Plano', 'Data Início'],
    autoDate: 'dataInicio',
    relations: ['usuario', 'plano']
  },
  {
    name: 'Pagamento', lower: 'pagamento', plural: 'Pagamentos',
    fields: [
      { id: 'assinaturaId', label: 'Assinatura', type: 'select', rel: 'assinatura' },
      { id: 'valorPago', label: 'Valor Pago', type: 'number' },
      { id: 'metodo', label: 'Método', type: 'select', options: ['Pix', 'Cartão de Crédito', 'Boleto'] }
    ],
    headers: ['Assinatura', 'Valor', 'Método'],
    autoDate: 'dataPagamento',
    autoIdField: 'transacaoId',
    idPrefix: 'TX-',
    relations: ['assinatura']
  }
];

const getServiceName = (rel) => {
  if (rel === 'progresso_aula') return 'progressoService';
  if (rel === 'trilhaCurso') return 'trilhaCursosService';
  if (rel === 'avaliacao') return 'avaliacoesService';
  return rel + 'sService';
};

const getServiceFile = (rel) => rel === 'progresso_aula' ? 'progresso' : rel;

entities.forEach(ent => {
  const dir = path.join(pagesDir, ent.plural + 'Pages');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const serviceExport = getServiceName(ent.lower);
  const serviceFile = getServiceFile(ent.lower);

  // Auto logic
  let autoDateCode = ent.autoDate ? 'dataParaSalvar.' + ent.autoDate + ' = new Date().toISOString().split("T")[0];' : '';
  let idPrefix = ent.idPrefix ? "'" + ent.idPrefix + "' + " : '';
  let autoIdCode = ent.autoIdField ? 'dataParaSalvar.' + ent.autoIdField + ' = ' + idPrefix + 'crypto.randomUUID().split("-")[0].toUpperCase();' : '';

  // Imports for relations
  let relationImports = ent.relations.map(rel => {
    return "import { " + getServiceName(rel) + " } from '../../services/" + getServiceFile(rel) + ".service';";
  }).join('\\n');

  // States for relations
  let relationStates = ent.relations.map(rel => {
    return "  const [" + rel + "List, set" + rel.charAt(0).toUpperCase() + rel.slice(1) + "List] = useState<any[]>([]);";
  }).join('\\n');

  // Fetching relations
  let fetchRelations = ent.relations.map(rel => {
    return "      const " + rel + "Data = await " + getServiceName(rel) + ".findAll();\\n      set" + rel.charAt(0).toUpperCase() + rel.slice(1) + "List(" + rel + "Data);";
  }).join('\\n');

  const indexContent = "import { useEffect, useState } from 'react';\\n" +
"import type { I" + ent.name + " } from '../../models/" + ent.lower + ".model';\\n" +
"import { " + ent.lower + "Schema } from '../../models/" + ent.lower + ".model';\\n" +
"import { " + serviceExport + " } from '../../services/" + serviceFile + ".service';\\n" +
relationImports + "\\n" +
"import { " + ent.name + "Form } from './" + ent.name + "Form';\\n" +
"import { " + ent.name + "Table } from './" + ent.name + "Table';\\n\\n" +
"export const " + ent.plural + "Pages = () => {\\n" +
"  const [item, setItem] = useState<I" + ent.name + " | null>(null);\\n" +
"  const [lista, setLista] = useState<I" + ent.name + "[]>([]);\\n" +
"  const [errors, setErrors] = useState<Record<string, string>>({});\\n" +
"  const [keyReiniciar, setKeyReiniciar] = useState(0);\\n\\n" +
relationStates + "\\n\\n" +
"  const carregarDados = async () => {\\n" +
"    try {\\n" +
"      const dados = await " + serviceExport + ".findAll();\\n" +
"      setLista(dados);\\n" +
fetchRelations + "\\n" +
"    } catch (error) {\\n" +
"      console.error('Erro ao carregar:', error);\\n" +
"    }\\n" +
"  };\\n\\n" +
"  useEffect(() => { carregarDados(); }, []);\\n\\n" +
"  const validar = (data: I" + ent.name + "): I" + ent.name + " | null => {\\n" +
"    setErrors({});\\n" +
"    const result = " + ent.lower + "Schema.safeParse(data);\\n" +
"    if (!result.success) {\\n" +
"      const errosFormatados: Record<string, string> = {};\\n" +
"      result.error.issues.forEach((err) => {\\n" +
"        if (err.path[0]) errosFormatados[err.path[0] as string] = err.message;\\n" +
"      });\\n" +
"      setErrors(errosFormatados);\\n" +
"      return null;\\n" +
"    }\\n" +
"    return result.data;\\n" +
"  };\\n\\n" +
"  const handleSave = async (data: I" + ent.name + ") => {\\n" +
"    const validado = validar(data);\\n" +
"    if (!validado) return;\\n\\n" +
"    try {\\n" +
"      const dataParaSalvar = { ...validado };\\n" +
"      if (validado.id && validado.id.trim() !== '') {\\n" +
"        await " + serviceExport + ".update(validado.id, dataParaSalvar);\\n" +
"        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));\\n" +
"      } else {\\n" +
"        dataParaSalvar.id = crypto.randomUUID();\\n" +
"        " + autoDateCode + "\\n" +
"        " + autoIdCode + "\\n" +
"        const novo = await " + serviceExport + ".create(dataParaSalvar);\\n" +
"        setLista([...lista, novo]);\\n" +
"      }\\n" +
"      setItem(null);\\n" +
"      setErrors({});\\n" +
"      setKeyReiniciar(prev => prev + 1);\\n" +
"    } catch (error) {\\n" +
"      console.error('Erro ao salvar:', error);\\n" +
"    }\\n" +
"  };\\n\\n" +
"  const handleDelete = async (id: string) => {\\n" +
"    try {\\n" +
"      await " + serviceExport + ".delete(id);\\n" +
"      setLista(lista.filter(t => String(t.id) !== String(id)));\\n" +
"    } catch (error) {\\n" +
"      console.error('Erro ao excluir:', error);\\n" +
"    }\\n" +
"  };\\n\\n" +
"  return (\\n" +
"    <div className='container-fluid mt-4 px-4'>\\n" +
"      <h3 className='mb-3 border-bottom pb-2'>" + ent.plural + "</h3>\\n" +
"      <div className='row'>\\n" +
"        <div className='col-lg-4 col-md-5 mb-4'>\\n" +
"          <" + ent.name + "Form\\n" +
"            key={item ? item.id : 'new-' + keyReiniciar}\\n" +
"            item={item}\\n" +
"            onSave={handleSave}\\n" +
"            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}\\n" +
"            errors={errors}\\n" +
ent.relations.map(rel => "            " + rel + "List={" + rel + "List}").join('\\n') + "\\n" +
"          />\\n" +
"        </div>\\n" +
"        <div className='col-lg-8 col-md-7'>\\n" +
"          <" + ent.name + "Table\\n" +
"            items={lista}\\n" +
"            onEdit={(i) => { setItem(i); setErrors({}); }}\\n" +
"            onDelete={handleDelete}\\n" +
"            itemEmEdicao={item}\\n" +
"          />\\n" +
"        </div>\\n" +
"      </div>\\n" +
"    </div>\\n" +
"  );\\n" +
"};\\n";

  fs.writeFileSync(path.join(dir, 'index.tsx'), indexContent);

  // 2. Generate Form
  let hasSelect = ent.fields.some(f => f.type === 'select');
  
  let formPropsRelations = ent.relations.map(rel => "  " + rel + "List?: any[];").join('\\n');

  let formFields = ent.fields.map(f => {
    if (f.type === 'select') {
      if (f.rel) {
        return "          <Select\\n" +
"            id='" + f.id + "'\\n" +
"            label='" + f.label + "'\\n" +
"            value={formData." + f.id + " || ''}\\n" +
"            onChange={(val) => handleChange('" + f.id + "', val)}\\n" +
"            error={errors." + f.id + "}\\n" +
"            options={(" + f.rel + "List || []).map(r => ({ value: String(r.id), label: r.nomeCompleto || r.nome || r.titulo || r.id }))}\\n" +
"          />";
      } else if (f.options) {
        let opts = JSON.stringify(f.options.map(o => ({ value: o, label: o })));
        return "          <Select\\n" +
"            id='" + f.id + "'\\n" +
"            label='" + f.label + "'\\n" +
"            value={formData." + f.id + " || ''}\\n" +
"            onChange={(val) => handleChange('" + f.id + "', val)}\\n" +
"            error={errors." + f.id + "}\\n" +
"            options={" + opts + "}\\n" +
"          />";
      }
    }
    
    return "          <Input\\n" +
"            id='" + f.id + "'\\n" +
"            type='" + f.type + "'\\n" +
"            label='" + f.label + "'\\n" +
"            value={formData." + f.id + " || ''}\\n" +
"            onChange={(val) => handleChange('" + f.id + "', val)}\\n" +
"            error={errors." + f.id + "}\\n" +
"          />";
  }).join('\\n');

  const formContent = "import { useState, useEffect } from 'react';\\n" +
"import type { I" + ent.name + " } from '../../models/" + ent.lower + ".model';\\n" +
"import { Input } from '../../components/Input';\\n" +
"import { Button } from '../../components/Button';\\n" +
(hasSelect ? "import { Select } from '../../components/Select';\\n" : "") +
"\\n" +
"interface Props {\\n" +
"  item: I" + ent.name + " | null;\\n" +
"  onSave: (data: I" + ent.name + ") => void;\\n" +
"  onCancel: () => void;\\n" +
"  errors: Record<string, string>;\\n" +
formPropsRelations + "\\n" +
"}\\n\\n" +
"export const " + ent.name + "Form = ({ item, onSave, onCancel, errors" + (ent.relations.length > 0 ? ', ' + ent.relations.map(r => r+'List').join(', ') : '') + " }: Props) => {\\n" +
"  const [formData, setFormData] = useState<Partial<I" + ent.name + ">>({});\\n\\n" +
"  useEffect(() => {\\n" +
"    if (item) setFormData(item);\\n" +
"    else setFormData({});\\n" +
"  }, [item]);\\n\\n" +
"  const handleChange = (name: string, value: string) => {\\n" +
"    setFormData({ ...formData, [name]: value });\\n" +
"  };\\n\\n" +
"  return (\\n" +
"    <div className='card shadow-lg border-0 rounded-3'>\\n" +
"      <div className='card-header bg-dark text-white rounded-top-3'>\\n" +
"        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Cadastro</h5>\\n" +
"      </div>\\n" +
"      <div className='card-body bg-light'>\\n" +
"        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as I" + ent.name + "); }}>\\n" +
formFields + "\\n" +
"          <div className='d-flex gap-2 mt-4'>\\n" +
"            <Button type='submit' value='Salvar Registro' variant='primary' className='w-100' />\\n" +
"            {item && <Button type='button' value='Cancelar Edição' variant='outline-secondary' className='w-100' onClick={onCancel} />}\\n" +
"          </div>\\n" +
"        </form>\\n" +
"      </div>\\n" +
"    </div>\\n" +
"  );\\n" +
"};\\n";

  fs.writeFileSync(path.join(dir, ent.name + 'Form.tsx'), formContent);

  // 3. Generate Table
  let tableHeaders = ent.headers.map(h => "<th>" + h + "</th>").join("");
  let tableCells = ent.fields.slice(0, ent.headers.length).map(f => {
      // Simplificado
      return "<td>{item." + f.id + "}</td>";
  }).join("");

  const tableContent = "import { useState } from 'react';\\n" +
"import type { I" + ent.name + " } from '../../models/" + ent.lower + ".model';\\n\\n" +
"interface Props {\\n" +
"  items: I" + ent.name + "[];\\n" +
"  onEdit: (item: I" + ent.name + ") => void;\\n" +
"  onDelete: (id: string) => void;\\n" +
"  itemEmEdicao: I" + ent.name + " | null;\\n" +
"}\\n\\n" +
"export const " + ent.name + "Table = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {\\n" +
"  const [paginaAtual, setPaginaAtual] = useState(1);\\n" +
"  const itensPorPagina = 5;\\n" +
"  \\n" +
"  const idxUltimo = paginaAtual * itensPorPagina;\\n" +
"  const idxPrimeiro = idxUltimo - itensPorPagina;\\n" +
"  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);\\n" +
"  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;\\n\\n" +
"  return (\\n" +
"    <div className='card shadow border-0 rounded-3'>\\n" +
"      <div className='card-header bg-white border-bottom'>\\n" +
"        <h5 className='mb-0 fw-bold text-dark'>Listagem de Dados</h5>\\n" +
"      </div>\\n" +
"      <div className='card-body p-0'>\\n" +
"        <div className='table-responsive'>\\n" +
"          <table className='table table-hover align-middle mb-0'>\\n" +
"            <thead className='table-light text-secondary'>\\n" +
"              <tr>\\n" +
"                <th className='ps-4'>ID</th>\\n" +
tableHeaders + "\\n" +
"                <th className='text-center pe-4'>Ações</th>\\n" +
"              </tr>\\n" +
"            </thead>\\n" +
"            <tbody>\\n" +
"              {items.length === 0 ? (\\n" +
"                <tr><td colSpan={10} className='text-center py-5 text-muted'>Nenhum registro encontrado no sistema.</td></tr>\\n" +
"              ) : (\\n" +
"                itensPaginados.map(item => (\\n" +
"                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}>\\n" +
"                    <td className='ps-4 fw-bold text-secondary'>{String(item.id).substring(0, 4)}</td>\\n" +
tableCells + "\\n" +
"                    <td className='text-center pe-4'>\\n" +
"                      <button className='btn btn-sm btn-light text-primary me-2 border shadow-sm' onClick={() => onEdit(item)}>\\n" +
"                        <i className='bi bi-pencil-square'></i> Editar\\n" +
"                      </button>\\n" +
"                      <button className='btn btn-sm btn-light text-danger border shadow-sm' onClick={() => { if(confirm('Confirmar exclusão definitiva?')) onDelete(item.id!); }}>\\n" +
"                        <i className='bi bi-trash'></i> Excluir\\n" +
"                      </button>\\n" +
"                    </td>\\n" +
"                  </tr>\\n" +
"                ))\\n" +
"              )}\\n" +
"            </tbody>\\n" +
"          </table>\\n" +
"        </div>\\n" +
"        \\n" +
"        {items.length > 0 && (\\n" +
"          <div className='d-flex justify-content-between align-items-center p-3 bg-light border-top rounded-bottom-3'>\\n" +
"            <small className='text-secondary fw-semibold'>Mostrando {idxPrimeiro + 1} a {Math.min(idxUltimo, items.length)} de {items.length} registros</small>\\n" +
"            <div className='btn-group shadow-sm'>\\n" +
"              <button className='btn btn-sm btn-white border' disabled={paginaAtual === 1} onClick={() => setPaginaAtual(p => p - 1)}>\\n" +
"                <i className='bi bi-chevron-left'></i> Anterior\\n" +
"              </button>\\n" +
"              <span className='btn btn-sm btn-primary px-3 fw-bold'>{paginaAtual} de {totalPaginas}</span>\\n" +
"              <button className='btn btn-sm btn-white border' disabled={paginaAtual >= totalPaginas} onClick={() => setPaginaAtual(p => p + 1)}>\\n" +
"                Próximo <i className='bi bi-chevron-right'></i>\\n" +
"              </button>\\n" +
"            </div>\\n" +
"          </div>\\n" +
"        )}\\n" +
"      </div>\\n" +
"    </div>\\n" +
"  );\\n" +
"};\\n";

  fs.writeFileSync(path.join(dir, ent.name + 'Table.tsx'), tableContent);
});

console.log("UI components regenerated successfully!");
