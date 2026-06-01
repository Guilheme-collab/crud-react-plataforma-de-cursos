import { useEffect, useState } from 'react';
import type { ITrilha } from '../../models/trilha.model';
import { trilhaSchema } from '../../models/trilha.model';
import { trilhasService } from '../../services/trilha.service';
import { categoriasService } from '../../services/categoria.service';
import { cursosService } from '../../services/curso.service';
import { TrilhaForm } from './TrilhaForm';
import { TrilhaTable } from './TrilhaTable';

export const TrilhasPages = () => {
  const [item, setItem] = useState<ITrilha | null>(null);
  const [lista, setLista] = useState<ITrilha[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [categoriaList, setCategoriaList] = useState<any[]>([]);
  const [cursoList, setCursoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await trilhasService.findAll();
      setLista(dados);
      const categoriaData = await categoriasService.findAll();
      setCategoriaList(categoriaData);
      const cursoData = await cursosService.findAll();
      setCursoList(cursoData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: ITrilha): ITrilha | null => {
    setErrors({});
    const result = trilhaSchema.safeParse(data);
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

  const handleSave = async (data: ITrilha) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await trilhasService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();

        const novo = await trilhasService.create(dataParaSalvar);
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
      await trilhasService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Trilhas</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <TrilhaForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            categoriaList={categoriaList}
            cursoList={cursoList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <TrilhaTable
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
