import { useEffect, useState } from 'react';
import type { ICertificado } from '../../models/certificado.model';
import { certificadoSchema } from '../../models/certificado.model';
import { certificadosService } from '../../services/certificado.service';
import { usuariosService } from '../../services/usuario.service';
import { cursosService } from '../../services/curso.service';
import { trilhasService } from '../../services/trilha.service';
import { CertificadoForm } from './CertificadoForm';
import { CertificadoTable } from './CertificadoTable';

export const CertificadosPages = () => {
  const [item, setItem] = useState<ICertificado | null>(null);
  const [lista, setLista] = useState<ICertificado[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [keyReiniciar, setKeyReiniciar] = useState(0);

  const [usuarioList, setUsuarioList] = useState<any[]>([]);
  const [cursoList, setCursoList] = useState<any[]>([]);
  const [trilhaList, setTrilhaList] = useState<any[]>([]);

  const carregarDados = async () => {
    try {
      const dados = await certificadosService.findAll();
      setLista(dados);
      const usuarioData = await usuariosService.findAll();
      setUsuarioList(usuarioData);
      const cursoData = await cursosService.findAll();
      setCursoList(cursoData);
      const trilhaData = await trilhasService.findAll();
      setTrilhaList(trilhaData);
    } catch (error) {
      console.error('Erro ao carregar:', error);
    }
  };

  useEffect(() => { carregarDados(); }, []);

  const validar = (data: ICertificado): ICertificado | null => {
    setErrors({});
    const result = certificadoSchema.safeParse(data);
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

  const handleSave = async (data: ICertificado) => {
    const validado = validar(data);
    if (!validado) return;

    try {
      const dataParaSalvar = { ...validado };

      if (validado.id && validado.id.trim() !== '') {
        await certificadosService.update(validado.id, dataParaSalvar);
        setLista(lista.map(t => String(t.id) === String(validado.id) ? dataParaSalvar : t));
      } else {
        dataParaSalvar.id = crypto.randomUUID();
        dataParaSalvar.dataEmissao = new Date().toISOString().split('T')[0];
        dataParaSalvar.codigo = 'CERT-' + crypto.randomUUID().split('-')[0].toUpperCase();
        const novo = await certificadosService.create(dataParaSalvar);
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
      await certificadosService.delete(id);
      setLista(lista.filter(t => String(t.id) !== String(id)));
    } catch (error) {
      console.error('Erro ao excluir:', error);
    }
  };

  return (
    <div className='container-fluid mt-4 px-4'>
      <h3 className='mb-3 border-bottom pb-2'>Certificados</h3>
      <div className='row'>
        <div className='col-lg-4 col-md-5 mb-4'>
          <CertificadoForm
            key={item ? item.id : 'new-' + keyReiniciar}
            item={item}
            onSave={handleSave}
            onCancel={() => { setItem(null); setErrors({}); setKeyReiniciar(prev => prev + 1); }}
            errors={errors}
            usuarioList={usuarioList}
            cursoList={cursoList}
            trilhaList={trilhaList}
          />
        </div>
        <div className='col-lg-8 col-md-7'>
          <CertificadoTable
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
