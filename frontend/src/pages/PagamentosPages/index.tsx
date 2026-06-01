import { useEffect, useState } from 'react';
import type { IPagamento } from '../../models/pagamento.model';
import { pagamentoSchema } from '../../models/pagamento.model';
import { pagamentosService } from '../../services/pagamento.service';
import { assinaturasService } from '../../services/assinatura.service';
import { PagamentoForm } from './PagamentoForm';
import { PagamentoTable } from './PagamentoTable';

export const PagamentosPages = () => {
  const [item, setItem] = useState<IPagamento | null>(null);
  const [lista, setLista] = useState<IPagamento[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [assinaturaList, setAssinaturaList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await pagamentosService.findAll();
      setLista(dados);
      const assinaturaData = await assinaturasService.findAll();
      setAssinaturaList(assinaturaData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IPagamento): IPagamento | null => {
    setErrors({});
    const result = pagamentoSchema.safeParse(data);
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

  const handleSave = async (data: IPagamento) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await pagamentosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataPagamento = new Date().toISOString().split('T')[0];
        dataParaSalvar.transacaoId = 'TX-' + crypto.randomUUID().split('-')[0].toUpperCase();
        const novo = await pagamentosService.create(dataParaSalvar);
        setLista([...lista, novo]);
      }
      setItem(null);
      setErrors({});
      setKeyReiniciar(prev => prev + 1);
    } catch (error) {
      console.error('Erro ao salvar:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await pagamentosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Pagamentos</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <PagamentoForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            assinaturaList={assinaturaList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <PagamentoTable
            items={lista}
            onEdit={(i) => { setItem(i); setErrors({}); }}
            onDelete={handleDelete}
            itemEmEdicao={item}
          />
        </div>
      </div>
    </div>
  );
};
