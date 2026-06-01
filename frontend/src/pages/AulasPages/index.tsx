import { useEffect, useState } from 'react';
import type { IAula } from '../../models/aula.model';
import { aulaSchema } from '../../models/aula.model';
import { aulasService } from '../../services/aula.service';
import { modulosService } from '../../services/modulo.service';
import { AulaForm } from './AulaForm';
import { AulaTable } from './AulaTable';

export const AulasPages = () => {
  const [item, setItem] = useState<IAula | null>(null);
  const [lista, setLista] = useState<IAula[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [moduloList, setModuloList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await aulasService.findAll();
      setLista(dados);
      const moduloData = await modulosService.findAll();
      setModuloList(moduloData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IAula): IAula | null => {
    setErrors({});
    const result = aulaSchema.safeParse(data);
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

  const handleSave = async (data: IAula) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await aulasService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();

        const novo = await aulasService.create(dataParaSalvar);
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
      await aulasService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Aulas</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <AulaForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            moduloList={moduloList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <AulaTable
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
