import { useState, useEffect } from 'react';
import type { IAvaliacao } from '../../models/avaliacao.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: IAvaliacao | null;
  onSave: (data: IAvaliacao) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  cursoList?: any[];
}

export const AvaliacaoForm = ({ item, onSave, onCancel, errors, usuarioList, cursoList }: Props) => {
  const [formData, setFormData] = useState<Partial<IAvaliacao>>({ usuarioId: '', cursoId: '', nota: 0, dataAvaliacao: new Date().toISOString().split('T')[0] });

  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  const handleChange = (name: string, value: string) => {
    if (name === 'nota') {
      setFormData({ ...formData, [name]: value === '' ? 0 : Number(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Nova'} Avaliação</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IAvaliacao); }}>
          <Select
            id='usuarioId'
            label='Usuário'
            value={formData.usuarioId || ''}
            onChange={(val) => handleChange('usuarioId', val)}
            error={errors.usuarioId}
            options={(usuarioList || []).map(r => ({ value: String(r.id), label: r.nomeCompleto || r.nome || r.id }))}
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
            id='nota'
            type='number'
            label='Nota (1-5)'
            value={formData.nota || ''}
            onChange={(val) => handleChange('nota', val)}
            error={errors.nota}
            min='1'
            max='5'
          />
          <Input
            id='comentario'
            type='text'
            label='Comentário (Opcional)'
            value={formData.comentario || ''}
            onChange={(val) => handleChange('comentario', val)}
            error={errors.comentario}
          />
          <Input
            id='dataAvaliacao'
            type='date'
            label='Data Avaliação (Auto-preenchida)'
            value={formData.dataAvaliacao || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataAvaliacao}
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
