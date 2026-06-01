import { useEffect, useState } from 'react';
import type { IMatricula } from '../../models/matricula.model';
import { matriculaSchema } from '../../models/matricula.model';
import { matriculasService } from '../../services/matricula.service';
import { usuariosService } from '../../services/usuario.service';
import { cursosService } from '../../services/curso.service';
import { MatriculaForm } from './MatriculaForm';
import { MatriculaTable } from './MatriculaTable';

export const MatriculasPages = () => {
  const [item, setItem] = useState<IMatricula | null>(null);
  const [lista, setLista] = useState<IMatricula[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [cursoList, setCursoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await matriculasService.findAll();
      setLista(dados);
      const usuarioData = await usuariosService.findAll();
      setUsuarioList(usuarioData);
      const cursoData = await cursosService.findAll();
      setCursoList(cursoData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IMatricula): IMatricula | null => {
    setErrors({});
    const result = matriculaSchema.safeParse(data);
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

  const handleSave = async (data: IMatricula) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await matriculasService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataMatricula = new Date().toISOString().split('T')[0];
        const novo = await matriculasService.create(dataParaSalvar);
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
      await matriculasService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Matriculas</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <MatriculaForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            usuarioList={usuarioList}
            cursoList={cursoList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <MatriculaTable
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
