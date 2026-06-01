import { useEffect, useState } from 'react';
import type { IUsuario } from '../../models/usuario.model';
import { usuarioSchema } from '../../models/usuario.model';
import { usuariosService } from '../../services/usuario.service';

import { UsuarioForm } from './UsuarioForm';
import { UsuarioTable } from './UsuarioTable';

export const UsuariosPages = () => {
  const [item, setItem] = useState<IUsuario | null>(null);
  const [lista, setLista] = useState<IUsuario[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);
  const [carregando, setCarregando] = useState(true);
  const [erroCarregamento, setErroCarregamento] = useState<string>('');

  const carregarDados = async () => {
    try {
      setCarregando(true);
      setErroCarregamento('');
      const dados = await usuariosService.findAll();
      setLista(dados || []);
    } catch (error) {
      console.error('Erro ao carregar:', error);
      setErroCarregamento('Erro ao conectar com o servidor. Verifique se o JSON Server está rodando na porta 4000.');
      setLista([]);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => { 
    carregarDados(); 
  }, []);

  const validar = (data: IUsuario): IUsuario | null => {
    setErrors({});
    const result = usuarioSchema.safeParse(data);
    if (!result.success) {
      const errosFormatados: Record<string, string> = {};
      result.error.issues.forEach((err) => {
        if (err.path[0]) errosFormatados[err.path[0] as string] = err.message;
      });
      setErrors(errosFormatados);
      return null;
    }
    return result.data;
  };

  const handleSave = async (data: IUsuario) => {
    const validado = validar(data);
    if (!validado) return;

    const emailExists = lista.some(u => u.email && validado.email && u.email.toLowerCase() === validado.email.toLowerCase() && String(u.id) !== String(validado.id));
    if (emailExists) {
      setErrors({ email: 'Este e-mail já está em uso.' });
      return;
    }

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await usuariosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataCadastro = new Date().toISOString().split('T')[0];
        const novo = await usuariosService.create(dataParaSalvar);
        setLista([...lista, novo]);
      }
      setItem(null);
      setErrors({});
      setKeyReiniciar(prev => prev + 1);
    } catch (error) {
      console.error('Erro ao salvar:', error);
      setErrors({ submit: 'Erro ao salvar os dados.' });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await usuariosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
      alert('Erro ao excluir o usuário.');
    }
  };

  if (carregando) {
    return (
      <div className='container-fluid mt-4 px-4'>
        <div className="alert alert-info">Carregando dados...</div>
      </div>
    );
  }

  if (erroCarregamento) {
    return (
      <div className='container-fluid mt-4 px-4'>
        <div className="alert alert-danger">
          <strong>⚠️ Erro:</strong> {erroCarregamento}
          <br/>
          <small>Certifique-se de que o JSON Server está rodando: <code>npm run server</code></small>
          <br/>
          <button className="btn btn-sm btn-danger mt-2" onClick={carregarDados}>Tentar novamente</button>
        </div>
      </div>
    );
  }

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Usuarios</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <UsuarioForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <UsuarioTable
            items={lista}
            onEdit={(i) => { setItem(i); setErrors({}); }}
            onDelete={handleDelete}
            itemEmEdicao={item}
          />
        </div>
      </div>
    </div>
  );
};
