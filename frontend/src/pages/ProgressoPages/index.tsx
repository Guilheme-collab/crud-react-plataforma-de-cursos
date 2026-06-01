import { useEffect, useState } from 'react';
import type { IProgresso } from '../../models/progresso_aula.model';
import { progresso_aulaSchema } from '../../models/progresso_aula.model';
import { progressoService } from '../../services/progresso.service';
import { usuariosService } from '../../services/usuario.service';
import { aulasService } from '../../services/aula.service';
import { ProgressoForm } from './ProgressoForm';
import { ProgressoTable } from './ProgressoTable';

export const ProgressoPages = () => {
  const [item, setItem] = useState<IProgresso | null>(null);
  const [lista, setLista] = useState<IProgresso[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [aulaList, setAulaList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await progressoService.findAll();
      setLista(dados);
      const usuarioData = await usuariosService.findAll();
      setUsuarioList(usuarioData);
      const aulaData = await aulasService.findAll();
      setAulaList(aulaData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IProgresso): IProgresso | null => {
    setErrors({});
    const result = progresso_aulaSchema.safeParse(data);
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

  const handleSave = async (data: IProgresso) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await progressoService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataConclusao = new Date().toISOString().split('T')[0];
        const novo = await progressoService.create(dataParaSalvar);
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
      await progressoService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Progresso</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <ProgressoForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            usuarioList={usuarioList}
            aulaList={aulaList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <ProgressoTable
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
