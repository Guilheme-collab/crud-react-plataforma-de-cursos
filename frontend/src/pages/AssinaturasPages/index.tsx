import { useEffect, useState } from 'react';
import type { IAssinatura } from '../../models/assinatura.model';
import { assinaturaSchema } from '../../models/assinatura.model';
import { assinaturasService } from '../../services/assinatura.service';
import { usuariosService } from '../../services/usuario.service';
import { planosService } from '../../services/plano.service';
import { AssinaturaForm } from './AssinaturaForm';
import { AssinaturaTable } from './AssinaturaTable';

export const AssinaturasPages = () => {
  const [item, setItem] = useState<IAssinatura | null>(null);
  const [lista, setLista] = useState<IAssinatura[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [planoList, setPlanoList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await assinaturasService.findAll();
      setLista(dados);
      const usuarioData = await usuariosService.findAll();
      setUsuarioList(usuarioData);
      const planoData = await planosService.findAll();
      setPlanoList(planoData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: IAssinatura): IAssinatura | null => {
    setErrors({});
    const result = assinaturaSchema.safeParse(data);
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

  const handleSave = async (data: IAssinatura) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await assinaturasService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataInicio = new Date().toISOString().split('T')[0];
        const novo = await assinaturasService.create(dataParaSalvar);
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
      await assinaturasService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Assinaturas</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <AssinaturaForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            usuarioList={usuarioList}
            planoList={planoList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <AssinaturaTable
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
