import { useEffect, useState } from 'react';
import type { IModulo } from '../../models/modulo.model';
import { moduloSchema } from '../../models/modulo.model';
import { modulosService } from '../../services/modulo.service';
import { cursosService } from '../../services/curso.service';
import { ModuloForm } from './ModuloForm';
import { ModuloTable } from './ModuloTable';

export const ModulosPages = () => {
  const [item, setItem] = useState<IModulo | null>(null);
  const [lista, setLista] = useState<IModulo[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [cursoList, setCursoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await modulosService.findAll();
      setLista(dados);
      const cursoData = await cursosService.findAll();
      setCursoList(cursoData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IModulo): IModulo | null => {
    setErrors({});
    const result = moduloSchema.safeParse(data);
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

  const handleSave = async (data: IModulo) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await modulosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();

        const novo = await modulosService.create(dataParaSalvar);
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
      await modulosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Modulos</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <ModuloForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            cursoList={cursoList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <ModuloTable
            items={lista}
            onEdit={(i) => { setItem(i); setErrors({}); }}
            onDelete={handleDelete}
            itemEmEdicao={item}
            cursoList={cursoList}
          />
        </div>
      </div>
    </div>
  );
};
