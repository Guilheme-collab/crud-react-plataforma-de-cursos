import { useState, useEffect } from 'react';
import type { IPagamento } from '../../models/pagamento.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';
import { planosService } from '../../services/plano.service';

interface Props {
  item: IPagamento | null;
  onSave: (data: IPagamento) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  assinaturaList?: any[];
}

export const PagamentoForm = ({ item, onSave, onCancel, errors, assinaturaList }: Props) => {
  const [formData, setFormData] = useState<Partial<IPagamento>>({
    assinaturaId: '',
    valorPago: 0,
    dataPagamento: '',
    metodo: '',
    transacaoId: ''
  });
  const [planos, setPlanos] = useState<any[]>([]);
  const [usuarios, setUsuarios] = useState<any[]>([]);

  useEffect(() => {
    const carregarPlanos = async () => {
      try {
        const dados = await planosService.findAll();
        setPlanos(dados);
      } catch (error) {
        console.error('Erro ao carregar planos:', error);
      }
    };
    carregarPlanos();
  }, []);

  useEffect(() => {
    if (item) {
      setFormData(item);
    } else {
      setFormData({
        assinaturaId: '',
        valorPago: 0,
        dataPagamento: new Date().toISOString().split('T')[0],
        metodo: '',
        transacaoId: ''
      });
    }
  }, [item]);

  const handleChange = (name: string, value: string) => {
    if (name === 'valorPago') {
      const assinatura = assinaturaList?.find(a => String(a.id) === String(formData.assinaturaId));
      if (assinatura) {
        const plano = planos.find(p => String(p.id) === String(assinatura.planoId));
        setFormData({
          ...formData,
          valorPago: plano?.preco || 0
        });
      }
    } else if (name === 'assinaturaId') {
      const assinatura = assinaturaList?.find(a => String(a.id) === String(value));
      if (assinatura) {
        const plano = planos.find(p => String(p.id) === String(assinatura.planoId));
        setFormData({
          ...formData,
          assinaturaId: value,
          valorPago: plano?.preco || 0
        });
      } else {
        setFormData({ ...formData, [name]: value });
      }
    } else if (name !== 'transacaoId') {
      setFormData({ ...formData, [name]: value });
    }
  };

  // Função para gerar label da assinatura (usuário + plano)
  const getAssinaturaLabel = (assinatura: any) => {
    const usuario = usuarios.find(u => String(u.id) === String(assinatura.usuarioId));
    const plano = planos.find(p => String(p.id) === String(assinatura.planoId));
    const usuarioNome = usuario?.nomeCompleto || usuario?.nome || 'Usuário';
    const planoNome = plano?.nome || 'Plano';
    return `${usuarioNome} - ${planoNome}`;
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Pagamento</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IPagamento); }}>
          <Select
            id='assinaturaId'
            label='Assinatura'
            value={formData.assinaturaId || ''}
            onChange={(val) => handleChange('assinaturaId', val)}
            error={errors.assinaturaId}
            options={(assinaturaList || []).map(r => {
              const usuario = usuarios.find(u => String(u.id) === String(r.usuarioId));
              const plano = planos.find(p => String(p.id) === String(r.planoId));
              const usuarioNome = usuario?.nomeCompleto || usuario?.nome || 'Usuário';
              const planoNome = plano?.nome || 'Plano';
              return { value: String(r.id), label: `${usuarioNome} - ${planoNome}` };
            })}
          />
          <Input
            id='valorPago'
            type='number'
            label='Valor Pago (R$) - Auto-preenchido'
            value={formData.valorPago ?? ''}
            onChange={() => {}}
            error={errors.valorPago}
            step='0.01'
            disabled={true}
          />
          <Input
            id='dataPagamento'
            type='date'
            label='Data Pagamento (Auto-preenchida)'
            value={formData.dataPagamento || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataPagamento}
            disabled={true}
          />
          <Select
            id='metodo'
            label='Método Pagamento'
            value={formData.metodo || ''}
            onChange={(val) => handleChange('metodo', val)}
            error={errors.metodo}
            options={[
              { value: 'Pix', label: 'Pix' },
              { value: 'Cartão de Crédito', label: 'Cartão de Crédito' },
              { value: 'Boleto', label: 'Boleto' }
            ]}
          />
          <Input
            id='transacaoId'
            type='text'
            label='ID Transação (Auto-gerado)'
            value={formData.transacaoId || ''}
            onChange={() => {}}
            error={errors.transacaoId}
            disabled={true}
          />

          <div className='d-flex gap-2 mt-4'>
            <Button type='submit' value='Salvar Registro' variant='primary' className='w-100' />
            {item && <Button type='button' value='Cancelar Edição' variant='outline-secondary' className='w-100' onClick={onCancel} />}
          </div>
        </form>
      </div>
    </div>
  );
};
