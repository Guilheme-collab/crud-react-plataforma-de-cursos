import { useState, useEffect } from 'react';
import type { IAula } from '../../models/aula.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: IAula | null;
  onSave: (data: IAula) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  moduloList?: any[];
}

export const AulaForm = ({ item, onSave, onCancel, errors, moduloList }: Props) => {
  const [formData, setFormData] = useState<Partial<IAula>>({ moduloId: '', titulo: '', tipo: '', url: '', duracao: 0, ordem: 0 });

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (name: string, value: string) => {
    if (name === 'duracao' || name === 'ordem') {
      setFormData({ ...formData, [name]: value === '' ? 0 : Number(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Nova'} Aula</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IAula); }}>
          <Select
            id='moduloId'
            label='Módulo'
            value={formData.moduloId || ''}
            onChange={(val) => handleChange('moduloId', val)}
            error={errors.moduloId}
            options={(moduloList || []).map(r => ({ value: String(r.id), label: r.titulo || r.nome || r.id }))}
          />
          <Input
            id='titulo'
            type='text'
            label='Título da Aula'
            value={formData.titulo || ''}
            onChange={(val) => handleChange('titulo', val)}
            error={errors.titulo}
          />
          <Select
            id='tipo'
            label='Tipo Conteúdo'
            value={formData.tipo || ''}
            onChange={(val) => handleChange('tipo', val)}
            error={errors.tipo}
            options={[
              { value: 'Vídeo', label: 'Vídeo' },
              { value: 'Texto', label: 'Texto' },
              { value: 'Quiz', label: 'Quiz' }
            ]}
          />
          <Input
            id='url'
            type='text'
            label='URL do Conteúdo'
            value={formData.url || ''}
            onChange={(val) => handleChange('url', val)}
            error={errors.url}
          />
          <Input
            id='duracao'
            type='number'
            label='Duração (min)'
            value={formData.duracao || ''}
            onChange={(val) => handleChange('duracao', val)}
            error={errors.duracao}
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
