import { useState, useEffect } from 'react';
import type { IAssinatura } from '../../models/assinatura.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: IAssinatura | null;
  onSave: (data: IAssinatura) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  planoList?: any[];
}

export const AssinaturaForm = ({ item, onSave, onCancel, errors, usuarioList, planoList }: Props) => {
  const [formData, setFormData] = useState<Partial<IAssinatura>>(
    item || { usuarioId: '', planoId: '', dataInicio: '', dataFim: '' }
  );

  useEffect(() => {
    if (item) setFormData(item);
    else setFormData({ usuarioId: '', planoId: '', dataInicio: '', dataFim: '' });
  }, [item]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Nova'} Assinatura</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IAssinatura); }}>
          <Select
            id='usuarioId'
            label='Usuário'
            value={formData.usuarioId || ''}
            onChange={(val) => handleChange('usuarioId', val)}
            error={errors.usuarioId}
            options={(usuarioList || []).map(r => ({ value: String(r.id), label: r.nomeCompleto || r.nome || r.id }))}
          />
          <Select
            id='planoId'
            label='Plano'
            value={formData.planoId || ''}
            onChange={(val) => handleChange('planoId', val)}
            error={errors.planoId}
            options={(planoList || []).map(r => ({ value: String(r.id), label: r.nome || r.id }))}
          />
          <Input
            id='dataInicio'
            type='date'
            label='Data Início'
            value={formData.dataInicio || ''}
            onChange={(val) => handleChange('dataInicio', val)}
            error={errors.dataInicio}
          />
          <Input
            id='dataFim'
            type='date'
            label='Data Fim'
            value={formData.dataFim || ''}
            onChange={(val) => handleChange('dataFim', val)}
            error={errors.dataFim}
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
