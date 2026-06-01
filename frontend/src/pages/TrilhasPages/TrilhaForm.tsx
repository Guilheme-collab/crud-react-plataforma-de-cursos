import { useState, useEffect } from 'react';
import type { ITrilha } from '../../models/trilha.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: ITrilha | null;
  onSave: (data: ITrilha) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  categoriaList?: any[];
  cursoList?: any[];
}

export const TrilhaForm = ({ item, onSave, onCancel, errors, categoriaList }: Props) => {
  const [formData, setFormData] = useState<Partial<ITrilha>>({ titulo: '', descricao: '', categoriaId: '' });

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
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Nova'} Trilha</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as ITrilha); }}>
          <Input
            id='titulo'
            type='text'
            label='Título'
            value={formData.titulo || ''}
            onChange={(val) => handleChange('titulo', val)}
            error={errors.titulo}
          />
          <Input
            id='descricao'
            type='text'
            label='Descrição (Opcional)'
            value={formData.descricao || ''}
            onChange={(val) => handleChange('descricao', val)}
            error={errors.descricao}
          />
          <Select
            id='categoriaId'
            label='Categoria'
            value={formData.categoriaId || ''}
            onChange={(val) => handleChange('categoriaId', val)}
            error={errors.categoriaId}
            options={(categoriaList || []).map(r => ({ value: String(r.id), label: r.nome || r.id }))}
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
