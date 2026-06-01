import { usuariosService } from './usuario.service';
import { categoriasService } from './categoria.service';
import { cursosService } from './curso.service';
import { planosService } from './plano.service';

export async function getNomeUsuario(id: string): Promise<string> {
  try {
    const usuario = await usuariosService.findById(id);
    return usuario?.nomeCompleto || id;
  } catch {
    return id;
  }
}

export async function getNomeCategoria(id: string): Promise<string> {
  try {
    const categoria = await categoriasService.findById(id);
    return categoria?.nome || id;
  } catch {
    return id;
  }
}

export async function getNomeCurso(id: string): Promise<string> {
  try {
    const curso = await cursosService.findById(id);
    return curso?.titulo || id;
  } catch {
    return id;
  }
}

export async function getNomePlano(id: string): Promise<string> {
  try {
    const plano = await planosService.findById(id);
    return plano?.nome || id;
  } catch {
    return id;
  }
}
