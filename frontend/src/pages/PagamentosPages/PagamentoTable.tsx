import { useState, useEffect } from 'react';
import type { IPagamento } from '../../models/pagamento.model';
import { assinaturasService } from '../../services/assinatura.service';
import { usuariosService } from '../../services/usuario.service';
import { planosService } from '../../services/plano.service';

interface Props {
  items: IPagamento[];
  onEdit: (item: IPagamento) => void;
  onDelete: (id: string) => void;
  itemEmEdicao: IPagamento | null;
}

export const PagamentoTable = ({ items, onEdit, onDelete, itemEmEdicao }: Props) => {
  const [paginaAtual, setPaginaAtual] = useState(1);
  const [assinaturaDescricao, setAssinaturaDescricao] = useState<Record<string, string>>({});
  const itensPorPagina = 5;

  useEffect(() => {
    const loadAssinaturasInfo = async () => {
      const novasDescricoes: Record<string, string> = {};
      for (const item of items) {
        if (item.assinaturaId && !novasDescricoes[item.assinaturaId]) {
          try {
            const assinatura = await assinaturasService.findById(item.assinaturaId);
            if (assinatura) {
              const usuario = await usuariosService.findById(assinatura.usuarioId);
              const plano = await planosService.findById(assinatura.planoId);
              const usuarioNome = usuario?.nomeCompleto || 'N/A';
              const planoNome = plano?.nome || 'N/A';
              novasDescricoes[item.assinaturaId] = `${usuarioNome} - ${planoNome}`;
            } else {
              novasDescricoes[item.assinaturaId] = item.assinaturaId;
            }
          } catch {
            novasDescricoes[item.assinaturaId] = item.assinaturaId;
          }
        }
      }
      setAssinaturaDescricao(novasDescricoes);
    };
    loadAssinaturasInfo();
  }, [items]);

  const idxUltimo = paginaAtual * itensPorPagina;
  const idxPrimeiro = idxUltimo - itensPorPagina;
  const itensPaginados = items.slice(idxPrimeiro, idxUltimo);
  const totalPaginas = Math.ceil(items.length / itensPorPagina) || 1;

  return (
    <div className='card shadow border-0 rounded-3'>
      <div className='card-header bg-white border-bottom'>
        <h5 className='mb-0 fw-bold text-dark'>Listagem de Pagamentos</h5>
      </div>
      <div className='card-body p-0'>
        <div className='table-responsive'>
          <table className='table table-hover align-middle mb-0'>
            <thead className='table-light text-secondary'>
              <tr>
                <th className='ps-3'>ASSINATURA</th>
                <th>VALOR</th>
                <th>DATA PGTO</th>
                <th>MÉTODO</th>
                <th>TRANSAÇÃO</th>
                <th className='text-center pe-3'>AÇÕES</th>
              </tr>
            </thead>
            <tbody>
              {items.length === 0 ? (
                <tr><td colSpan={6} className='text-center py-5 text-muted'>Nenhum registro encontrado.</td></tr>
              ) : (
                itensPaginados.map(item => (
                  <tr key={item.id} className={itemEmEdicao?.id === item.id ? 'table-primary border-primary' : ''}>
                    <td className='ps-3 fw-bold'>{assinaturaDescricao[item.assinaturaId] || item.assinaturaId || '-'}</td>
                    <td>R$ {item.valorPago ? parseFloat(String(item.valorPago)).toFixed(2) : '-'}</td>
                    <td>{item.dataPagamento || '-'}</td>
                    <td>{item.metodo || '-'}</td>
                    <td>{item.transacaoId || '-'}</td>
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
