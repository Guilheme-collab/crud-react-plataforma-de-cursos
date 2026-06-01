import { useEffect, useState } from 'react';
import type { ICurso } from '../../models/curso.model';
import { cursoSchema } from '../../models/curso.model';
import { cursosService } from '../../services/curso.service';
import { usuariosService } from '../../services/usuario.service';
import { categoriasService } from '../../services/categoria.service';
import { CursoForm } from './CursoForm';
import { CursoTable } from './CursoTable';

export const CursosPages = () => {
  const [item, setItem] = useState<ICurso | null>(null);
  const [lista, setLista] = useState<ICurso[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [categoriaList, setCategoriaList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await cursosService.findAll();
      setLista(dados);
      const usuarioData = await usuariosService.findAll();
      setUsuarioList(usuarioData);
      const categoriaData = await categoriasService.findAll();
      setCategoriaList(categoriaData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: ICurso): ICurso | null => {
    setErrors({});
    const result = cursoSchema.safeParse(data);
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

  const handleSave = async (data: ICurso) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await cursosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataPublicacao = new Date().toISOString().split('T')[0];
        const novo = await cursosService.create(dataParaSalvar);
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
      await cursosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Cursos</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <CursoForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            usuarioList={usuarioList}
            categoriaList={categoriaList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <CursoTable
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
