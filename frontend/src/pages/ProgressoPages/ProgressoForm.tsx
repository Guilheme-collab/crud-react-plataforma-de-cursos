import { useState, useEffect } from 'react';
import type { IProgresso } from '../../models/progresso_aula.model';

import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Select } from '../../components/Select';

interface Props {
  item: IProgresso | null;
  onSave: (data: IProgresso) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  aulaList?: any[];
}

export const ProgressoForm = ({ item, onSave, onCancel, errors, usuarioList, aulaList }: Props) => {
  const [formData, setFormData] = useState<Partial<IProgresso>>({
    usuarioId: '',
    aulaId: '',
    status: '',
    dataConclusao: ''
  });

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Cadastro</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IProgresso); }}>
          <Select
            id='usuarioId'
            label='Usuário'
            value={formData.usuarioId || ''}
            onChange={(val) => handleChange('usuarioId', val)}
            error={errors.usuarioId}
            options={(usuarioList || []).map(r => ({ value: String(r.id), label: r.nomeCompleto || r.nome || r.id }))}
          />
          <Select
            id='aulaId'
            label='Aula'
            value={formData.aulaId || ''}
            onChange={(val) => handleChange('aulaId', val)}
            error={errors.aulaId}
            options={(aulaList || []).map(r => ({ value: String(r.id), label: r.titulo || r.id }))}
          />
          <Select
            id='status'
            label='Status'
            value={formData.status || ''}
            onChange={(val) => handleChange('status', val)}
            error={errors.status}
            options={[{'value': 'Em Andamento', 'label': 'Em Andamento'}, {'value': 'Concluído', 'label': 'Concluído'}]}
          />
          <Input
            id='dataConclusao'
            type='date'
            label='Data Conclusão (Opcional - Editável)'
            value={formData.dataConclusao || ''}
            onChange={(val) => handleChange('dataConclusao', val)}
            error={errors.dataConclusao}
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
