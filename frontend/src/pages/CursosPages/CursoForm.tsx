import { useState } from 'react';
import type { ICurso } from '../../models/curso.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: ICurso | null;
  onSave: (data: ICurso) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  categoriaList?: any[];
}

export const CursoForm = ({ item, onSave, onCancel, errors, usuarioList, categoriaList }: Props) => {
  const [formData, setFormData] = useState<Partial<ICurso>>(item || { 
    titulo: '',
    descricao: '',
    instrutorId: '',
    categoriaId: '',
    nivel: '',
    dataPublicacao: new Date().toISOString().split('T')[0],
    aulas: 0,
    horas: 0
  });

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Cadastro</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as ICurso); }}>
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
            label='Descrição'
            value={formData.descricao || ''}
            onChange={(val) => handleChange('descricao', val)}
            error={errors.descricao}
          />
          <Select
            id='instrutorId'
            label='Instrutor'
            value={formData.instrutorId || ''}
            onChange={(val) => handleChange('instrutorId', val)}
            error={errors.instrutorId}
            options={(usuarioList || []).map(r => ({ value: String(r.id), label: r.nomeCompleto || r.nome || r.id }))}
          />
          <Select
            id='categoriaId'
            label='Categoria'
            value={formData.categoriaId || ''}
            onChange={(val) => handleChange('categoriaId', val)}
            error={errors.categoriaId}
            options={(categoriaList || []).map(r => ({ value: String(r.id), label: r.nome || r.id }))}
          />
          <Select
            id='nivel'
            label='Nível'
            value={formData.nivel || ''}
            onChange={(val) => handleChange('nivel', val)}
            error={errors.nivel}
            options={[{'value': 'Iniciante', 'label': 'Iniciante'}, {'value': 'Intermediário', 'label': 'Intermediário'}, {'value': 'Avançado', 'label': 'Avançado'}]}
          />
          <Input
            id='aulas'
            type='number'
            label='Total Aulas'
            value={formData.aulas || ''}
            onChange={(val) => handleChange('aulas', val)}
            error={errors.aulas}
          />
          <Input
            id='horas'
            type='number'
            label='Total Horas'
            value={formData.horas || ''}
            onChange={(val) => handleChange('horas', val)}
            error={errors.horas}
          />
          <Input
            id='dataPublicacao'
            type='date'
            label='Data Publicação'
            value={formData.dataPublicacao || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataPublicacao}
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
