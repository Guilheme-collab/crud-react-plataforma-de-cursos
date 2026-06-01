import { useState, useEffect } from 'react';
import type { ITrilhaCurso } from '../../models/trilhaCurso.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: ITrilhaCurso | null;
  onSave: (data: ITrilhaCurso) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  trilhaList?: any[];
  cursoList?: any[];
}

export const TrilhaCursoForm = ({ item, onSave, onCancel, errors, trilhaList, cursoList }: Props) => {
  const [formData, setFormData] = useState<Partial<ITrilhaCurso>>({
    trilhaId: '',
    cursoId: '',
    ordem: 1
  });

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (name: string, value: string) => {
    if (name === 'ordem') {
      setFormData({ ...formData, [name]: value === '' ? 1 : Number(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Cadastro</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as ITrilhaCurso); }}>
          <Select
            id='trilhaId'
            label='Trilha'
            value={formData.trilhaId || ''}
            onChange={(val) => handleChange('trilhaId', val)}
            error={errors.trilhaId}
            options={(trilhaList || []).map(r => ({ value: String(r.id), label: r.titulo || r.id }))}
          />
          <Select
            id='cursoId'
            label='Curso'
            value={formData.cursoId || ''}
            onChange={(val) => handleChange('cursoId', val)}
            error={errors.cursoId}
            options={(cursoList || []).map(r => ({ value: String(r.id), label: r.titulo || r.id }))}
          />
          <Input
            id='ordem'
            type='number'
            label='Ordem'
            value={formData.ordem ?? ''}
            onChange={(val) => handleChange('ordem', val)}
            error={errors.ordem}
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
