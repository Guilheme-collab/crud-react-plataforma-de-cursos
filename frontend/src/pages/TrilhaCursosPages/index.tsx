import { useEffect, useState } from 'react';
import type { ITrilhaCurso } from '../../models/trilhaCurso.model';
import { trilhaCursoSchema } from '../../models/trilhaCurso.model';
import { trilhaCursosService } from '../../services/trilhaCurso.service';
import { trilhasService } from '../../services/trilha.service';
import { cursosService } from '../../services/curso.service';
import { TrilhaCursoForm } from './TrilhaCursoForm';
import { TrilhaCursoTable } from './TrilhaCursoTable';

export const TrilhaCursosPages = () => {
  const [item, setItem] = useState<ITrilhaCurso | null>(null);
  const [lista, setLista] = useState<ITrilhaCurso[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [trilhaList, setTrilhaList] = useState<any[]>([]);
  const [cursoList, setCursoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await trilhaCursosService.findAll();
      setLista(dados);
      const trilhaData = await trilhasService.findAll();
      setTrilhaList(trilhaData);
      const cursoData = await cursosService.findAll();
      setCursoList(cursoData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: ITrilhaCurso): ITrilhaCurso | null => {
    setErrors({});
    const result = trilhaCursoSchema.safeParse(data);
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

  const handleSave = async (data: ITrilhaCurso) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await trilhaCursosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();

        const novo = await trilhaCursosService.create(dataParaSalvar);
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
      await trilhaCursosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>TrilhaCursos</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <TrilhaCursoForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            trilhaList={trilhaList}
            cursoList={cursoList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <TrilhaCursoTable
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
