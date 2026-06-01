import { useEffect, useState } from 'react';
import type { IAvaliacao } from '../../models/avaliacao.model';
import { avaliacaoSchema } from '../../models/avaliacao.model';
import { avaliacoesService } from '../../services/avaliacao.service';
import { usuariosService } from '../../services/usuario.service';
import { cursosService } from '../../services/curso.service';
import { AvaliacaoForm } from './AvaliacaoForm';
import { AvaliacaoTable } from './AvaliacaoTable';

export const AvaliacoesPages = () => {
  const [item, setItem] = useState<IAvaliacao | null>(null);
  const [lista, setLista] = useState<IAvaliacao[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [cursoList, setCursoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await avaliacoesService.findAll();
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

  const validar = (data: IAvaliacao): IAvaliacao | null => {
    setErrors({});
    const result = avaliacaoSchema.safeParse(data);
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

  const handleSave = async (data: IAvaliacao) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await avaliacoesService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataAvaliacao = new Date().toISOString().split('T')[0];
        const novo = await avaliacoesService.create(dataParaSalvar);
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
      await avaliacoesService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Avaliacoes</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <AvaliacaoForm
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
          <AvaliacaoTable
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
