import { useState, useEffect } from 'react';
import type { ICertificado } from '../../models/certificado.model';
import { usuariosService } from '../../services/usuario.service';
import { cursosService } from '../../services/curso.service';
import { trilhasService } from '../../services/trilha.service';

interface Props {
  items: ICertificado[];
  onEdit: (item: ICertificado) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: ICertificado | null;
}

export const CertificadoTable = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {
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
        if (item.cursoId && !novosNomes[item.cursoId]) {
          try {
            const curso = await cursosService.findById(item.cursoId);
            novosNomes[item.cursoId] = curso?.titulo || item.cursoId;
          } catch {
            novosNomes[item.cursoId] = item.cursoId;
          }
        }
        if (item.trilhaId && !novosNomes[item.trilhaId]) {
          try {
            const trilha = await trilhasService.findById(item.trilhaId);
            novosNomes[item.trilhaId] = trilha?.titulo || item.trilhaId;
          } catch {
            novosNomes[item.trilhaId] = item.trilhaId;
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
        <h5 className='mb-0 fw-bold text-dark'>Listagem de Certificados</h5>
      </div>
      <div className='card-body p-0'>
        <div className='table-responsive'>
          <table className='table table-hover align-middle mb-0'>
            <thead className='table-light text-secondary'>
              <tr>
                <th className='ps-3'>USUÁRIO</th>
                <th>CURSO</th>
                <th>TRILHA</th>
                <th>CÓDIGO VERIFICAÇÃO</th>
                <th>DATA EMISSÃO</th>
                <th className='text-center pe-3'>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={6} className='text-center py-5 text-muted'>Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}>
                    <td className='ps-3 fw-bold'>{nomes[item.usuarioId] || item.usuarioId || '-'}</td>
                    <td>{nomes[item.cursoId] || item.cursoId || '-'}</td>
                    <td>{nomes[item.trilhaId] || item.trilhaId || '-'}</td>
                    <td>{item.codigo || '-'}</td>
                    <td>{item.dataEmissao || '-'}</td>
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
