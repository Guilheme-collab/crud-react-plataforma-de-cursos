import { useState, useEffect } from 'react';
import type { ICertificado } from '../../models/certificado.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { Select } from '../../components/Select';

interface Props {
  item: ICertificado | null;
  onSave: (data: ICertificado) => void;
  onCancel: () => void;
  errors: Record<string, string>;
  usuarioList?: any[];
  cursoList?: any[];
  trilhaList?: any[];
}

export const CertificadoForm = ({ item, onSave, onCancel, errors, usuarioList, cursoList, trilhaList }: Props) => {
  const [formData, setFormData] = useState<Partial<ICertificado>>({
    usuarioId: '',
    cursoId: '',
    trilhaId: '',
    codigo: '',
    dataEmissao: new Date().toISOString().split('T')[0]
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
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as ICertificado); }}>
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
          <Select
            id='trilhaId'
            label='Trilha (Opcional)'
            value={formData.trilhaId || ''}
            onChange={(val) => handleChange('trilhaId', val)}
            error={errors.trilhaId}
            options={(trilhaList || []).map(r => ({ value: String(r.id), label: r.titulo || r.id }))}
          />
          <Input
            id='codigo'
            type='text'
            label='Código Verificação (Auto-gerado)'
            value={formData.codigo || ''}
            onChange={() => {}}
            error={errors.codigo}
            disabled={true}
          />
          <Input
            id='dataEmissao'
            type='date'
            label='Data Emissão'
            value={formData.dataEmissao || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataEmissao}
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
