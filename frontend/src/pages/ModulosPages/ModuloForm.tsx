import { useState, useEffect } from 'react';
import type { IModulo } from '../../models/modulo.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: IModulo | null;
  onSave: (data: IModulo) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  cursoList?: any[];
}

export const ModuloForm = ({ item, onSave, onCancel, errors, cursoList }: Props) => {
  const [formData, setFormData] = useState<Partial<IModulo>>({ cursoId: '', titulo: '', ordem: 0 });

  useEffect(() => {
    if (item) setFormData(item);
    else setFormData({ cursoId: '', titulo: '', ordem: 0 });
  }, [item]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Módulo</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IModulo); }}>
          <Select
            id='cursoId'
            label='Curso'
            value={formData.cursoId || ''}
            onChange={(val) => handleChange('cursoId', val)}
            error={errors.cursoId}
            options={(cursoList || []).map(r => ({ value: String(r.id), label: r.titulo || r.nome || r.id }))}
          />
          <Input
            id='titulo'
            type='text'
            label='Título do Módulo'
            value={formData.titulo || ''}
            onChange={(val) => handleChange('titulo', val)}
            error={errors.titulo}
          />
          <Input
            id='ordem'
            type='number'
            label='Ordem'
            value={formData.ordem || ''}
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
