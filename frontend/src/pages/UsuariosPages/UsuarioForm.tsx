import { useState } from 'react';
import type { IUsuario } from '../../models/usuario.model';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';


interface Props {
  item: IUsuario | null;
  onSave: (data: IUsuario) => void;
  onCancel: () => void;
  errors: Record<string, string>;

}

export const UsuarioForm = ({ item, onSave, onCancel, errors }: Props) => {
  const [formData, setFormData] = useState<Partial<IUsuario>>(
    item || { 
      nomeCompleto: '',
      email: '',
      senhaHash: '',
      dataCadastro: new Date().toISOString().split('T')[0]
    }
  );

  const handleChange = (name: string, value: string) => {
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className='card shadow-lg border-0 rounded-3'>
      <div className='card-header bg-dark text-white rounded-top-3'>
        <h5 className='card-title mb-0 fw-bold'>{item ? 'Editar' : 'Novo'} Cadastro</h5>
      </div>
      <div className='card-body bg-light'>
        <form onSubmit={(e) => { e.preventDefault(); onSave(formData as IUsuario); }}>
          <Input
            id='nomeCompleto'
            type='text'
            label='Nome Completo'
            value={formData.nomeCompleto || ''}
            onChange={(val) => handleChange('nomeCompleto', val)}
            error={errors.nomeCompleto}
          />
          <Input
            id='email'
            type='email'
            label='E-mail'
            value={formData.email || ''}
            onChange={(val) => handleChange('email', val)}
            error={errors.email}
          />
          <Input
            id='senhaHash'
            type='password'
            label='Senha'
            value={formData.senhaHash || ''}
            onChange={(val) => handleChange('senhaHash', val)}
            error={errors.senhaHash}
          />
          <Input
            id='dataCadastro'
            type='date'
            label='Data Cadastro'
            value={formData.dataCadastro || new Date().toISOString().split('T')[0]}
            onChange={() => {}}
            error={errors.dataCadastro}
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
