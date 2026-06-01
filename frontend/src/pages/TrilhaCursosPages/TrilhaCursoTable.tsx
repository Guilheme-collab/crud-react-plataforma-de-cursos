import { useState, useEffect } from 'react';
import type { ITrilhaCurso } from '../../models/trilhaCurso.model';
import { trilhasService } from '../../services/trilha.service';
import { cursosService } from '../../services/curso.service';

interface Props {
  items: ITrilhaCurso[];
  onEdit: (item: ITrilhaCurso) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: ITrilhaCurso | null;
}

export const TrilhaCursoTable = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [nomes, setNomes] = useState<Record<string, string>>({});
  const itensPorPagina = 5;

  useEffect(() => {
    const loadNomes = async () => {
      const novosNomes: Record<string, string> = {};
      for (const item of items) {
        if (item.trilhaId && !novosNomes[item.trilhaId]) {
          try {
            const trilha = await trilhasService.findById(item.trilhaId);
            novosNomes[item.trilhaId] = trilha?.titulo || item.trilhaId;
          } catch (e) {
            console.error('Erro ao carregar trilha:', item.trilhaId, e);
            novosNomes[item.trilhaId] = item.trilhaId;
          }
        }
        if (item.cursoId && !novosNomes[item.cursoId]) {
          try {
            const curso = await cursosService.findById(item.cursoId);
            novosNomes[item.cursoId] = curso?.titulo || item.cursoId;
          } catch (e) {
            console.error('Erro ao carregar curso:', item.cursoId, e);
            novosNomes[item.cursoId] = item.cursoId;
          }
        }
      }
      console.log('Nomes carregados:', novosNomes);
      setNomes(novosNomes);
    };
    loadNomes();
  }, [items]);

  const idxUltimo = paginaAtual * itensPorPagina;
  const idxPrimeiro = idxUltimo - itensPorPagina;
  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);
  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;

  return (
    <div className='card shadow border-0 rounded-3'>
      <div className='card-header bg-white border-bottom'>
        <h5 className='mb-0 fw-bold text-dark'>Listagem de Trilha-Cursos</h5>
      </div>
      <div className='card-body p-0'>
        <div className='table-responsive'>
          <table className='table table-hover align-middle mb-0'>
            <thead className='table-light text-secondary'>
              <tr>
                <th className='ps-3'>TRILHA</th>
                <th>CURSO</th><th>ORDEM</th>
                <th className='text-center pe-3'>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={4} className='text-center py-5 text-muted'>Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}>
                    <td className='ps-3 fw-bold'>{nomes[item.trilhaId] || item.trilhaId || '-'}</td>
                    <td>{nomes[item.cursoId] || item.cursoId || '-'}</td>
                    <td>{item.ordem || '-'}</td>
                    <td className='text-center pe-3'>
                      <button className='btn btn-sm btn-light text-primary me-1 border shadow-sm' onClick={() => onEdit(item)}>
                        <i className='bi bi-pencil-square'></i> Editar
                      </button>
                      <button className='btn btn-sm btn-light text-danger border shadow-sm' onClick={() => { if(confirm('Confirmar exclusão?')) onDelete(item.id!); }}>
                        <i className='bi bi-trash'></i> Excluir
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {items.length > 0 && (
          <div className='d-flex justify-content-between align-items-center p-3 bg-light border-top rounded-bottom-3'>
            <small className='text-secondary fw-semibold'>Mostrando {idxPrimeiro + 1} a {Math.min(idxUltimo, items.length)} de {items.length} registros</small>
            <div className='btn-group shadow-sm'>
              <button className='btn btn-sm btn-white border' disabled={paginaAtual === 1} onClick={() => setPaginaAtual(p => p - 1)}>
                <i className='bi bi-chevron-left'></i> Anterior
              </button>
              <span className='btn btn-sm btn-primary px-3 fw-bold'>{paginaAtual} de {totalPaginas}</span>
              <button className='btn btn-sm btn-white border' disabled={paginaAtual >= totalPaginas} onClick={() => setPaginaAtual(p => p + 1)}>
                Próximo <i className='bi bi-chevron-right'></i>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};