import { useState } from "react";
import { useLocation } from "react-router-dom"
import { Sidebar } from "./components/Sidebar"
import { TabNav } from "./components/TabNav"
import { AppRouter } from "./routers/app.routers"

const sgCursosRoutes = [
  "/usuarios", "/categorias", "/cursos", "/modulos", "/aulas", 
  "/matriculas", "/progresso", "/avaliacoes", "/trilhas", 
  "/trilhacursos", "/certificados", "/planos", "/assinaturas", "/pagamentos"
];

function App() {
  const location = useLocation();
  const showTabs = sgCursosRoutes.includes(location.pathname);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [hasError, setHasError] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (hasError) {
    return (
      <div className="alert alert-danger m-5">
        <h4>⚠️ Erro ao carregar aplicação</h4>
        <p>Verifique o console do navegador (F12) para mais detalhes.</p>
        <button className="btn btn-danger" onClick={() => window.location.reload()}>Recarregar página</button>
      </div>
    );
  }

  try {
    return (
      <div className="d-flex vh-100">
        {/* Sidebar Oculta/Deslizante */}
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Main Content Area */}
        <div className="d-flex flex-column flex-grow-1 overflow-auto w-100">
          
          {/* Header com Menu Hamburguer */}
          <div className="bg-white border-bottom px-3 py-2 d-flex align-items-center shadow-sm" style={{zIndex: 1000}}>
              <button 
                  className="btn btn-light me-3 border shadow-sm" 
                  onClick={toggleSidebar}
                  aria-label="Abrir menu"
              >
                  <i className="bi bi-list fs-5"></i>
              </button>
              <h5 className="mb-0 text-dark fw-bold">
                <i className="bi bi-mortarboard-fill me-2 text-info d-none d-sm-inline"></i>
                Guilherme.EDU
              </h5>
          </div>

          {/* Tab Navigation - only on SG Cursos pages */}
          {showTabs && <TabNav />}

          {/* Page Content */}
          <div className="flex-grow-1 bg-light">
            <AppRouter />
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error("Erro na aplicação:", error);
    setHasError(true);
    return (
      <div className="alert alert-danger m-5">
        <h4>⚠️ Erro ao renderizar aplicação</h4>
        <p>{String(error)}</p>
      </div>
    );
  }
}

export default App
