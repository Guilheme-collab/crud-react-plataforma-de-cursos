import os

pages_dir = os.path.join(os.getcwd(), 'src', 'pages')

# Each entity has:
# - formFields: fields shown in the form (user fills these)
# - tableCols: columns shown in the table (header label + field id)
# - autoFields: dict of field->code to auto-generate on create
# - relations: list of related entities to fetch for dropdowns

entities = [
  {
    'name': 'Usuario', 'lower': 'usuario', 'plural': 'Usuarios',
    'formFields': [
      { 'id': 'nomeCompleto', 'label': 'Nome Completo', 'type': 'text' },
      { 'id': 'email', 'label': 'E-mail', 'type': 'email' },
      { 'id': 'senhaHash', 'label': 'Senha', 'type': 'password' }
    ],
    'tableCols': [
      ('Nome', 'nomeCompleto'), ('Email', 'email'), ('Senha', 'senhaHash'), ('Data Cadastro', 'dataCadastro')
    ],
    'autoFields': { 'dataCadastro': "new Date().toISOString().split('T')[0]" },
    'relations': []
  },
  {
    'name': 'Categoria', 'lower': 'categoria', 'plural': 'Categorias',
    'formFields': [
      { 'id': 'nome', 'label': 'Nome da Categoria', 'type': 'text' },
      { 'id': 'descricao', 'label': 'Descrição', 'type': 'text' }
    ],
    'tableCols': [
      ('Nome', 'nome'), ('Descrição', 'descricao')
    ],
    'autoFields': {},
    'relations': []
  },
  {
    'name': 'Curso', 'lower': 'curso', 'plural': 'Cursos',
    'formFields': [
      { 'id': 'titulo', 'label': 'Título', 'type': 'text' },
      { 'id': 'descricao', 'label': 'Descrição', 'type': 'text' },
      { 'id': 'instrutorId', 'label': 'Instrutor', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'categoriaId', 'label': 'Categoria', 'type': 'select', 'rel': 'categoria' },
      { 'id': 'nivel', 'label': 'Nível', 'type': 'select', 'options': ['Iniciante', 'Intermediário', 'Avançado'] },
      { 'id': 'aulas', 'label': 'Total Aulas', 'type': 'number' },
      { 'id': 'horas', 'label': 'Total Horas', 'type': 'number' }
    ],
    'tableCols': [
      ('Título', 'titulo'), ('Instrutor', 'instrutorId'), ('Categoria', 'categoriaId'),
      ('Nível', 'nivel'), ('Publicação', 'dataPublicacao'), ('Aulas', 'aulas'), ('Horas', 'horas')
    ],
    'autoFields': { 'dataPublicacao': "new Date().toISOString().split('T')[0]" },
    'relations': ['usuario', 'categoria']
  },
  {
    'name': 'Modulo', 'lower': 'modulo', 'plural': 'Modulos',
    'formFields': [
      { 'id': 'cursoId', 'label': 'Curso', 'type': 'select', 'rel': 'curso' },
      { 'id': 'titulo', 'label': 'Título do Módulo', 'type': 'text' },
      { 'id': 'ordem', 'label': 'Ordem', 'type': 'number' }
    ],
    'tableCols': [
      ('Curso', 'cursoId'), ('Título', 'titulo'), ('Ordem', 'ordem')
    ],
    'autoFields': {},
    'relations': ['curso']
  },
  {
    'name': 'Aula', 'lower': 'aula', 'plural': 'Aulas',
    'formFields': [
      { 'id': 'moduloId', 'label': 'Módulo', 'type': 'select', 'rel': 'modulo' },
      { 'id': 'titulo', 'label': 'Título da Aula', 'type': 'text' },
      { 'id': 'tipo', 'label': 'Tipo Conteúdo', 'type': 'select', 'options': ['Vídeo', 'Texto', 'Quiz'] },
      { 'id': 'url', 'label': 'URL do Conteúdo', 'type': 'text' },
      { 'id': 'duracao', 'label': 'Duração (min)', 'type': 'number' },
      { 'id': 'ordem', 'label': 'Ordem', 'type': 'number' }
    ],
    'tableCols': [
      ('Módulo', 'moduloId'), ('Título', 'titulo'), ('Tipo', 'tipo'),
      ('URL', 'url'), ('Duração', 'duracao'), ('Ordem', 'ordem')
    ],
    'autoFields': {},
    'relations': ['modulo']
  },
  {
    'name': 'Matricula', 'lower': 'matricula', 'plural': 'Matriculas',
    'formFields': [
      { 'id': 'usuarioId', 'label': 'Usuário', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'cursoId', 'label': 'Curso', 'type': 'select', 'rel': 'curso' },
      { 'id': 'dataConclusao', 'label': 'Data Conclusão (Opcional)', 'type': 'date' }
    ],
    'tableCols': [
      ('Usuário', 'usuarioId'), ('Curso', 'cursoId'), ('Data Matrícula', 'dataMatricula'), ('Conclusão', 'dataConclusao')
    ],
    'autoFields': { 'dataMatricula': "new Date().toISOString().split('T')[0]" },
    'relations': ['usuario', 'curso']
  },
  {
    'name': 'Progresso', 'lower': 'progresso_aula', 'plural': 'Progresso',
    'formFields': [
      { 'id': 'usuarioId', 'label': 'Usuário', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'aulaId', 'label': 'Aula', 'type': 'select', 'rel': 'aula' },
      { 'id': 'status', 'label': 'Status', 'type': 'select', 'options': ['Em Andamento', 'Concluído'] }
    ],
    'tableCols': [
      ('Usuário', 'usuarioId'), ('Aula', 'aulaId'), ('Conclusão', 'dataConclusao'), ('Status', 'status')
    ],
    'autoFields': { 'dataConclusao': "new Date().toISOString().split('T')[0]" },
    'relations': ['usuario', 'aula']
  },
  {
    'name': 'Avaliacao', 'lower': 'avaliacao', 'plural': 'Avaliacoes',
    'formFields': [
      { 'id': 'usuarioId', 'label': 'Usuário', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'cursoId', 'label': 'Curso', 'type': 'select', 'rel': 'curso' },
      { 'id': 'nota', 'label': 'Nota (1-5)', 'type': 'number' },
      { 'id': 'comentario', 'label': 'Comentário', 'type': 'text' }
    ],
    'tableCols': [
      ('Usuário', 'usuarioId'), ('Curso', 'cursoId'), ('Nota', 'nota'),
      ('Comentário', 'comentario'), ('Data', 'dataAvaliacao')
    ],
    'autoFields': { 'dataAvaliacao': "new Date().toISOString().split('T')[0]" },
    'relations': ['usuario', 'curso']
  },
  {
    'name': 'Trilha', 'lower': 'trilha', 'plural': 'Trilhas',
    'formFields': [
      { 'id': 'titulo', 'label': 'Título', 'type': 'text' },
      { 'id': 'descricao', 'label': 'Descrição', 'type': 'text' },
      { 'id': 'categoriaId', 'label': 'Categoria', 'type': 'select', 'rel': 'categoria' }
    ],
    'tableCols': [
      ('Título', 'titulo'), ('Descrição', 'descricao'), ('Categoria', 'categoriaId')
    ],
    'autoFields': {},
    'relations': ['categoria']
  },
  {
    'name': 'TrilhaCurso', 'lower': 'trilhaCurso', 'plural': 'TrilhaCursos',
    'formFields': [
      { 'id': 'trilhaId', 'label': 'Trilha', 'type': 'select', 'rel': 'trilha' },
      { 'id': 'cursoId', 'label': 'Curso', 'type': 'select', 'rel': 'curso' },
      { 'id': 'ordem', 'label': 'Ordem', 'type': 'number' }
    ],
    'tableCols': [
      ('Trilha', 'trilhaId'), ('Curso', 'cursoId'), ('Ordem', 'ordem')
    ],
    'autoFields': {},
    'relations': ['trilha', 'curso']
  },
  {
    'name': 'Certificado', 'lower': 'certificado', 'plural': 'Certificados',
    'formFields': [
      { 'id': 'usuarioId', 'label': 'Usuário', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'cursoId', 'label': 'Curso', 'type': 'select', 'rel': 'curso' },
      { 'id': 'trilhaId', 'label': 'Trilha (Opcional)', 'type': 'select', 'rel': 'trilha' }
    ],
    'tableCols': [
      ('Usuário', 'usuarioId'), ('Curso', 'cursoId'), ('Trilha', 'trilhaId'),
      ('Código Verificação', 'codigo'), ('Data Emissão', 'dataEmissao')
    ],
    'autoFields': {
      'dataEmissao': "new Date().toISOString().split('T')[0]",
      'codigo': "'CERT-' + crypto.randomUUID().split('-')[0].toUpperCase()"
    },
    'relations': ['usuario', 'curso', 'trilha']
  },
  {
    'name': 'Plano', 'lower': 'plano', 'plural': 'Planos',
    'formFields': [
      { 'id': 'nome', 'label': 'Nome do Plano', 'type': 'text' },
      { 'id': 'descricao', 'label': 'Descrição', 'type': 'text' },
      { 'id': 'preco', 'label': 'Preço (R$)', 'type': 'number' },
      { 'id': 'duracaoMeses', 'label': 'Duração (Meses)', 'type': 'number' }
    ],
    'tableCols': [
      ('Nome', 'nome'), ('Descrição', 'descricao'), ('Preço', 'preco'), ('Duração', 'duracaoMeses')
    ],
    'autoFields': {},
    'relations': []
  },
  {
    'name': 'Assinatura', 'lower': 'assinatura', 'plural': 'Assinaturas',
    'formFields': [
      { 'id': 'usuarioId', 'label': 'Usuário', 'type': 'select', 'rel': 'usuario' },
      { 'id': 'planoId', 'label': 'Plano', 'type': 'select', 'rel': 'plano' },
      { 'id': 'dataFim', 'label': 'Data Fim', 'type': 'date' }
    ],
    'tableCols': [
      ('Usuário', 'usuarioId'), ('Plano', 'planoId'), ('Data Início', 'dataInicio'), ('Data Fim', 'dataFim')
    ],
    'autoFields': { 'dataInicio': "new Date().toISOString().split('T')[0]" },
    'relations': ['usuario', 'plano']
  },
  {
    'name': 'Pagamento', 'lower': 'pagamento', 'plural': 'Pagamentos',
    'formFields': [
      { 'id': 'assinaturaId', 'label': 'Assinatura', 'type': 'select', 'rel': 'assinatura' },
      { 'id': 'valorPago', 'label': 'Valor Pago (R$)', 'type': 'number' },
      { 'id': 'metodo', 'label': 'Método Pagamento', 'type': 'select', 'options': ['Pix', 'Cartão de Crédito', 'Boleto'] }
    ],
    'tableCols': [
      ('Assinatura', 'assinaturaId'), ('Valor', 'valorPago'), ('Data Pgto', 'dataPagamento'),
      ('Método', 'metodo'), ('Transação', 'transacaoId')
    ],
    'autoFields': {
      'dataPagamento': "new Date().toISOString().split('T')[0]",
      'transacaoId': "'TX-' + crypto.randomUUID().split('-')[0].toUpperCase()"
    },
    'relations': ['assinatura']
  }
]

def get_service_name(rel):
    if rel == 'progresso_aula': return 'progressoService'
    if rel == 'trilhaCurso': return 'trilhaCursosService'
    if rel == 'avaliacao': return 'avaliacoesService'
    return rel + 'sService'

def get_service_file(rel):
    return 'progresso' if rel == 'progresso_aula' else rel

for ent in entities:
    dir_path = os.path.join(pages_dir, ent['plural'] + 'Pages')
    os.makedirs(dir_path, exist_ok=True)

    svc_export = get_service_name(ent['lower'])
    svc_file = get_service_file(ent['lower'])

    # Auto-field assignment lines
    auto_lines = "\n".join([f"        dataParaSalvar.{k} = {v};" for k, v in ent['autoFields'].items()])

    rel_imports = "\n".join([f"import {{ {get_service_name(r)} }} from '../../services/{get_service_file(r)}.service';" for r in ent['relations']])
    rel_states = "\n".join([f"  const [{r}List, set{r.capitalize()}List] = useState<any[]>([]);" for r in ent['relations']])
    fetch_rels = "\n".join([f"      const {r}Data = await {get_service_name(r)}.findAll();\n      set{r.capitalize()}List({r}Data);" for r in ent['relations']])
    rel_props_index = "\n".join([f"            {r}List={{{r}List}}" for r in ent['relations']])

    # ===================== 1. INDEX.TSX =====================
    index_tsx = f"""import {{ useEffect, useState }} from 'react';
import type {{ I{ent['name']} }} from '../../models/{ent['lower']}.model';
import {{ {ent['lower']}Schema }} from '../../models/{ent['lower']}.model';
import {{ {svc_export} }} from '../../services/{svc_file}.service';
{rel_imports}
import {{ {ent['name']}Form }} from './{ent['name']}Form';
import {{ {ent['name']}Table }} from './{ent['name']}Table';

export const {ent['plural']}Pages = () => {{
  const [item, setItem] = useState<I{ent['name']} | null>(null);
  const [lista, setLista] = useState<I{ent['name']}[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({{}});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

{rel_states}

  const carregarDados = async () => {{
    try {{
      const dados = await {svc_export}.findAll();
      setLista(dados);
{fetch_rels}
    }} catch (error) {{
      console.error('Erro ao carregar:', error);
    }}
  }};

  useEffect(() => {{ carregarDados(); }}, []);

  const validar = (data: I{ent['name']}): I{ent['name']} | null => {{
    setErrors({{}});
    const result = {ent['lower']}Schema.safeParse(data);
    if (!result.success) {{
      const errosFormatados: Record<string, string> = {{}};
      result.error.issues.forEach((err) => {{
        if (err.path[0]) errosFormatados[err.path[0] as string] = err.message;
      }});
      setErrors(errosFormatados);
      return null;
    }}
    return result.data;
  }};

  const handleSave = async (data: I{ent['name']}) => {{
    const validado = validar(data);
    if (!validado) return;

    try {{
      const dataParaSalvar = {{ ...validado }};

      if (validado.id && validado.id.trim() !== '') {{
        await {svc_export}.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      }} else {{
        dataParaSalvar.id = crypto.randomUUID();
{auto_lines}
        const novo = await {svc_export}.create(dataParaSalvar);
        setLista([...lista, novo]);
      }}
      setItem(null);
      setErrors({{}});
      setKeyReiniciar(prev => prev + 1);
    }} catch (error) {{
      console.error('Erro ao salvar:', error);
    }}
  }};

  const handleDelete = async (id: string) => {{
    try {{
      await {svc_export}.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    }} catch (error) {{
      console.error('Erro ao excluir:', error);
    }}
  }};

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>{ent['plural']}</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <{ent['name']}Form
            key={{item ? item.id : 'new-' + keyReiniciar}}
            item={{item}}
            onSave={{handleSave}}
            onCancel={{() => {{ setItem(null); setErrors({{}}); setKeyReiniciar(prev => prev + 1); }}}}
            errors={{errors}}
{rel_props_index}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <{ent['name']}Table
            items={{lista}}
            onEdit={{(i) => {{ setItem(i); setErrors({{}}); }}}}
            onDelete={{handleDelete}}
            itemEmEdicao={{item}}
          />
        </div>
      </div>
    </div>
  );
}};
"""
    with open(os.path.join(dir_path, 'index.tsx'), 'w', encoding='utf-8') as f:
        f.write(index_tsx)

    # ===================== 2. FORM.TSX =====================
    has_select = any(ff['type'] == 'select' for ff in ent['formFields'])
    has_input = any(ff['type'] != 'select' for ff in ent['formFields'])
    form_props_rels = "\n".join([f"  {r}List?: any[];" for r in ent['relations']])
    form_args_rels = (", " + ", ".join([f"{r}List" for r in ent['relations']])) if ent['relations'] else ""

    form_fields_code = ""
    for ff in ent['formFields']:
        if ff['type'] == 'select':
            if ff.get('rel'):
                opts = f"({ff['rel']}List || []).map(r => ({{ value: String(r.id), label: r.nomeCompleto || r.nome || r.titulo || r.id }}))"
                form_fields_code += f"""          <Select
            id='{ff['id']}'
            label='{ff['label']}'
            value={{formData.{ff['id']} || ''}}
            onChange={{(val) => handleChange('{ff['id']}', val)}}
            error={{errors.{ff['id']}}}
            options={{{opts}}}
          />
"""
            else:
                opts = str([{"value": o, "label": o} for o in ff['options']])
                form_fields_code += f"""          <Select
            id='{ff['id']}'
            label='{ff['label']}'
            value={{formData.{ff['id']} || ''}}
            onChange={{(val) => handleChange('{ff['id']}', val)}}
            error={{errors.{ff['id']}}}
            options={{{opts}}}
          />
"""
        else:
            form_fields_code += f"""          <Input
            id='{ff['id']}'
            type='{ff['type']}'
            label='{ff['label']}'
            value={{formData.{ff['id']} || ''}}
            onChange={{(val) => handleChange('{ff['id']}', val)}}
            error={{errors.{ff['id']}}}
          />
"""

    form_tsx = f"""import {{ useState, useEffect }} from 'react';
import type {{ I{ent['name']} }} from '../../models/{ent['lower']}.model';
{"import { Input } from '../../components/Input';" if has_input else ""}
import {{ Button }} from '../../components/Button';
{"import { Select } from '../../components/Select';" if has_select else ""}

interface Props {{
  item: I{ent['name']} | null;
  onSave: (data: I{ent['name']}) => void;
  onCancel: () => void;
  errors: Record<string, string>;
{form_props_rels}
}}

export const {ent['name']}Form = ({{ item, onSave, onCancel, errors{form_args_rels} }}: Props) => {{
  const [formData, setFormData] = useState<Partial<I{ent['name']}>>({{}});

  useEffect(() => {{
    if (item) setFormData(item);
    else setFormData({{}});
  }}, [item]);

  const handleChange = (name: string, value: string) => {{
    setFormData({{ ...formData, [name]: value }});
  }};

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{{item ? 'Editar' : 'Novo'}} Cadastro</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={{(e) => {{ e.preventDefault(); onSave(formData as I{ent['name']}); }}}}>
{form_fields_code}
          <div className='d-flex gap-2 mt-4'>
            <Button type='submit' value='Salvar Registro' variant='primary' className='w-100' />
            {{item && <Button type='button' value='Cancelar Edição' variant='outline-secondary' className='w-100' onClick={{onCancel}} />}}
          </div>
        </form>
      </div>
    </div>
  );
}};
"""
    with open(os.path.join(dir_path, f"{ent['name']}Form.tsx"), 'w', encoding='utf-8') as f:
        f.write(form_tsx)

    # ===================== 3. TABLE.TSX =====================
    th_code = "".join([f"<th>{h}</th>" for h, _ in ent['tableCols']])
    td_code = "".join([f"<td>{{item.{fid} || '-'}}</td>" for _, fid in ent['tableCols']])
    num_cols = len(ent['tableCols']) + 2  # +ID +Ações

    table_tsx = f"""import {{ useState }} from 'react';
import type {{ I{ent['name']} }} from '../../models/{ent['lower']}.model';

interface Props {{
  items: I{ent['name']}[];
  onEdit: (item: I{ent['name']}) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: I{ent['name']} | null;
}}

export const {ent['name']}Table = ({{ items, onEdit, onDelete, itemEmEdicao }}: Props) => {{
  const [paginaAtual, setPaginaAtual] = useState(1);
  const itensPorPagina = 5;

  const idxUltimo = paginaAtual * itensPorPagina;
  const idxPrimeiro = idxUltimo - itensPorPagina;
  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);
  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;

  return (
    <div className='card shadow border-0 rounded-3'>
      <div className='card-header bg-white border-bottom'>
        <h5 className='mb-0 fw-bold text-dark'>Listagem de {ent['plural']}</h5>
      </div>
      <div className='card-body p-0'>
        <div className='table-responsive'>
          <table className='table table-hover align-middle mb-0'>
            <thead className='table-light text-secondary'>
              <tr>
                <th className='ps-3'>ID</th>
                {th_code}
                <th className='text-center pe-3'>Ações</th>
              </tr>
            </thead>
            <tbody>
              {{items.length === 0 ? (
                <tr><td colSpan={{{num_cols}}} className='text-center py-5 text-muted'>Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={{item.id}} className={{itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}}>
                    <td className='ps-3 fw-bold text-secondary'>{{String(item.id).substring(0, 8)}}</td>
                    {td_code}
                    <td className='text-center pe-3'>
                      <button className='btn btn-sm btn-light text-primary me-1 border shadow-sm' onClick={{() => onEdit(item)}}>
                        <i className='bi bi-pencil-square'></i> Editar
                      </button>
                      <button className='btn btn-sm btn-light text-danger border shadow-sm' onClick={{() => {{ if(confirm('Confirmar exclusão?')) onDelete(item.id!); }}}}>
                        <i className='bi bi-trash'></i> Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}}
            </tbody>
          </table>
        </div>

        {{items.length > 0 && (
          <div className='d-flex justify-content-between align-items-center p-3 bg-light border-top rounded-bottom-3'>
            <small className='text-secondary fw-semibold'>Mostrando {{idxPrimeiro + 1}} a {{Math.min(idxUltimo, items.length)}} de {{items.length}} registros</small>
            <div className='btn-group shadow-sm'>
              <button className='btn btn-sm btn-white border' disabled={{paginaAtual === 1}} onClick={{() => setPaginaAtual(p => p - 1)}}>
                <i className='bi bi-chevron-left'></i> Anterior
              </button>
              <span className='btn btn-sm btn-primary px-3 fw-bold'>{{paginaAtual}} de {{totalPaginas}}</span>
              <button className='btn btn-sm btn-white border' disabled={{paginaAtual >= totalPaginas}} onClick={{() => setPaginaAtual(p => p + 1)}}>
                Próximo <i className='bi bi-chevron-right'></i>
              </button>
            </div>
          </div>
        )}}
      </div>
    </div>
  );
}};
"""
    with open(os.path.join(dir_path, f"{ent['name']}Table.tsx"), 'w', encoding='utf-8') as f:
        f.write(table_tsx)

print("Generated UI successfully.")
