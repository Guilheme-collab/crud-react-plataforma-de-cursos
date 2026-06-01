import { Route, Routes, Navigate } from "react-router-dom"
import { HomePages } from "../pages/HomePages"
import { SobrePages } from "../pages/SobrePages"

import { UsuariosPages } from "../pages/UsuariosPages"
import { CategoriasPages } from "../pages/CategoriasPages"
import { CursosPages } from "../pages/CursosPages"
import { ModulosPages } from "../pages/ModulosPages"
import { AulasPages } from "../pages/AulasPages"
import { MatriculasPages } from "../pages/MatriculasPages"
import { ProgressoPages } from "../pages/ProgressoPages"
import { AvaliacoesPages } from "../pages/AvaliacoesPages"
import { TrilhasPages } from "../pages/TrilhasPages"
import { TrilhaCursosPages } from "../pages/TrilhaCursosPages"
import { CertificadosPages } from "../pages/CertificadosPages"
import { PlanosPages } from "../pages/PlanosPages"
import { AssinaturasPages } from "../pages/AssinaturasPages"
import { PagamentosPages } from "../pages/PagamentosPages"

export const AppRouter = () => {
  return (
    <>
        <Routes>
            <Route path="/" element={<HomePages />} />
            <Route path="/sobre" element={<SobrePages />} />
            
            <Route path="/usuarios" element={<UsuariosPages />} />
            <Route path="/categorias" element={<CategoriasPages />} />
            <Route path="/cursos" element={<CursosPages />} />
            <Route path="/modulos" element={<ModulosPages />} />
            <Route path="/aulas" element={<AulasPages />} />
            <Route path="/matriculas" element={<MatriculasPages />} />
            <Route path="/progresso" element={<ProgressoPages />} />
            <Route path="/avaliacoes" element={<AvaliacoesPages />} />
            <Route path="/trilhas" element={<TrilhasPages />} />
            <Route path="/trilhacursos" element={<TrilhaCursosPages />} />
            <Route path="/certificados" element={<CertificadosPages />} />
            <Route path="/planos" element={<PlanosPages />} />
            <Route path="/assinaturas" element={<AssinaturasPages />} />
            <Route path="/pagamentos" element={<PagamentosPages />} />
            
            <Route path="*" element={<Navigate to="/" />} />
        </Routes>
    </>
    )
}
