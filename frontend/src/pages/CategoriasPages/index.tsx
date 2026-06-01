import { useEffect, useState } from 'react';
import type { ICategoria } from '../../models/categoria.model';
import { categoriaSchema } from '../../models/categoria.model';
import { categoriasService } from '../../services/categoria.service';

import { CategoriaForm } from './CategoriaForm';
import { CategoriaTable } from './CategoriaTable';

export const CategoriasPages = () => {
  const [item, setItem] = useState<ICategoria | null>(null);
  const [lista, setLista] = useState<ICategoria[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);



  const carregarDados = async () => {
    try {
      const dados = await categoriasService.findAll();
      setLista(dados);

    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: ICategoria): ICategoria | null => {
    setErrors({});
    const result = categoriaSchema.safeParse(data);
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

  const handleSave = async (data: ICategoria) => {
    const validado = validar(data);
    if (!validado) return;

    const nomeExists = lista.some(c => c.nome && validado.nome && c.nome.toLowerCase() === validado.nome.toLowerCase() && String(c.id) !== String(validado.id));
    if (nomeExists) {
      setErrors({ nome: 'Esta categoria já existe.' });
      return;
    }

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await categoriasService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();

        const novo = await categoriasService.create(dataParaSalvar);
        setLista([...lista, novo]);
      }
      setItem(null);
      setErrors({});
      setKeyReiniciar(prev => prev + 1);
    } catch (error) {
      console.error('Erro ao salvar:', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await categoriasService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Categorias</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <CategoriaForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}

          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <CategoriaTable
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
