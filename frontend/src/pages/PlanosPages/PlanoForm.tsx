import { useState, useEffect } from 'react';
import type { IPlano } from '../../models/plano.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';


interface Props {
  item: IPlano | null;
  onSave: (data: IPlano) => void;
  onCancel: () => void;
  errors: Record<string, string>;

}

export const PlanoForm = ({ item, onSave, onCancel, errors }: Props) => {
  const [formData, setFormData] = useState<Partial<IPlano>>({
    nome: '',
    descricao: '',
    preco: 0,
    duracaoMeses: 1
  });

  useEffect(() => {
    if (item) {
      setFormData(item);
    }
  }, [item]);

  const handleChange = (name: string, value: string) => {
    if (name === 'preco' || name === 'duracaoMeses') {
      setFormData({ ...formData, [name]: value === '' ? 0 : Number(value) });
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
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IPlano); }}>
          <Input
            id='nome'
            type='text'
            label='Nome do Plano'
            value={formData.nome || ''}
            onChange={(val) => handleChange('nome', val)}
            error={errors.nome}
          />
          <Input
            id='descricao'
            type='text'
            label='Descrição'
            value={formData.descricao || ''}
            onChange={(val) => handleChange('descricao', val)}
            error={errors.descricao}
          />
          <Input
            id='preco'
            type='number'
            label='Preço (R$)'
            value={formData.preco ?? ''}
            onChange={(val) => handleChange('preco', val)}
            error={errors.preco}
          />
          <Input
            id='duracaoMeses'
            type='number'
            label='Duração (Meses)'
            value={formData.duracaoMeses ?? ''}
            onChange={(val) => handleChange('duracaoMeses', val)}
            error={errors.duracaoMeses}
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
