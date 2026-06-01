import { useState, useEffect } from 'react';
import type { IMatricula } from '../../models/matricula.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: IMatricula | null;
  onSave: (data: IMatricula) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  cursoList?: any[];
}

export const MatriculaForm = ({ item, onSave, onCancel, errors, usuarioList, cursoList }: Props) => {
  const [formData, setFormData] = useState<Partial<IMatricula>>({ usuarioId: '', cursoId: '', dataMatricula: new Date().toISOString().split('T')[0] });

  useEffect(() => {
    if (item) setFormData(item);
  }, [item]);

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Nova'} Matrícula</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IMatricula); }}>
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
            id='dataMatricula'
            type='date'
            label='Data Matrícula (Auto-preenchida)'
            value={formData.dataMatricula || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataMatricula}
            disabled={true}
          />
          <Input
            id='dataConclusao'
            type='date'
            label='Data Conclusão (Opcional)'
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
