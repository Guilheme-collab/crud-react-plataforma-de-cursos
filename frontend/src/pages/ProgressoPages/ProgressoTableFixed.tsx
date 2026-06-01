import { useState, useEffect } from 'react';
import type { IProgresso } from '../../models/progresso_aula.model';
import { usuariosService } from '../../services/usuario.service';
import { aulasService } from '../../services/aula.service';

interface Props {
  items: IProgresso[];
  onEdit: (item: IProgresso) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: IProgresso | null;
}

export const ProgressoTable = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [nomes, setNomes] = useState<Record<string, string>>({});
  const itensPorPagina = 5;

  useEffect(() => {
    const loadNomes = async () => {
      const novosNomes: Record<string, string> = {};
      for (const item of items) {
        if (item.usuarioId && !novosNomes[item.usuarioId]) {
          try {
            const usuario = await usuariosService.findById(item.usuarioId);
            novosNomes[item.usuarioId] = usuario?.nomeCompleto || item.usuarioId;
          } catch {
            novosNomes[item.usuarioId] = item.usuarioId;
          }
        }
        if (item.aulaId && !novosNomes[item.aulaId]) {
          try {
            const aula = await aulasService.findById(item.aulaId);
            novosNomes[item.aulaId] = aula?.titulo || item.aulaId;
          } catch {
            novosNomes[item.aulaId] = item.aulaId;
          }
        }
      }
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
        <h5 className='mb-0 fw-bold text-dark'>Listagem de Progresso</h5>
      </div>
      <div className='card-body p-0'>
        <div className='table-responsive'>
          <table className='table table-hover align-middle mb-0'>
            <thead className='table-light text-secondary'>
              <tr>
                <th className='ps-3'>USUÁRIO</th>
                <th>AULA</th>
                <th>CONCLUSÃO</th>
                <th>STATUS</th>
                <th className='text-center pe-3'>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={5} className='text-center py-5 text-muted'>Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}>
                    <td className='ps-3 fw-bold'>{nomes[item.usuarioId] || item.usuarioId || '-'}</td>
                    <td>{nomes[item.aulaId] || item.aulaId || '-'}</td>
                    <td>{item.dataConclusao || '-'}</td>
                    <td>{item.status || '-'}</td>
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
