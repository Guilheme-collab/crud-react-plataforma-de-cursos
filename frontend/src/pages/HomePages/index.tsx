import { Link } from "react-router-dom";

export const HomePages = () => {
  return (
    <div className="container mt-5">
      <div className="text-center mb-5">
        <h1 className="display-5 fw-bold text-dark">
          <i className="bi bi-mortarboard-fill me-2 text-info"></i>
          Guilherme.EDU
        </h1>
        <p className="lead text-muted">Plataforma de Gerenciamento de Cursos e Trilhas (Visão Completa)</p>
      </div>

      <div className="row g-4 justify-content-center">
        
        {/* Gestão Acadêmica */}
        <div className="col-md-12 mb-2">
            <h5 className="border-bottom pb-2 text-secondary">Gestão de Conteúdo</h5>
        </div>
        
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-tags fs-1 text-primary mb-2 d-block"></i>
              <h5 className="card-title">Categorias</h5>
              <Link to="/categorias" className="btn btn-outline-primary btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-book fs-1 text-success mb-2 d-block"></i>
              <h5 className="card-title">Cursos</h5>
              <Link to="/cursos" className="btn btn-outline-success btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-journal-album fs-1 text-info mb-2 d-block"></i>
              <h5 className="card-title">Módulos & Aulas</h5>
              <Link to="/modulos" className="btn btn-outline-info btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-signpost-2 fs-1 text-primary mb-2 d-block"></i>
              <h5 className="card-title">Trilhas</h5>
              <Link to="/trilhas" className="btn btn-outline-primary btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>

        {/* Gestão de Alunos e Matrículas */}
        <div className="col-md-12 mb-2 mt-5">
            <h5 className="border-bottom pb-2 text-secondary">Alunos e Desempenho</h5>
        </div>

        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-people fs-1 text-dark mb-2 d-block"></i>
              <h5 className="card-title">Usuários</h5>
              <Link to="/usuarios" className="btn btn-outline-dark btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-ui-checks fs-1 text-warning mb-2 d-block"></i>
              <h5 className="card-title">Matrículas e Progresso</h5>
              <Link to="/matriculas" className="btn btn-outline-warning btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-star fs-1 text-danger mb-2 d-block"></i>
              <h5 className="card-title">Avaliações</h5>
              <Link to="/avaliacoes" className="btn btn-outline-danger btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-3 col-sm-6">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-award fs-1 text-success mb-2 d-block"></i>
              <h5 className="card-title">Certificados</h5>
              <Link to="/certificados" className="btn btn-outline-success btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>

        {/* Gestão Financeira */}
        <div className="col-md-12 mb-2 mt-5">
            <h5 className="border-bottom pb-2 text-secondary">Vendas e Financeiro</h5>
        </div>

        <div className="col-md-4 col-sm-6 mb-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-tags fs-1 text-secondary mb-2 d-block"></i>
              <h5 className="card-title">Planos</h5>
              <Link to="/planos" className="btn btn-outline-secondary btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4 col-sm-6 mb-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-calendar-check fs-1 text-primary mb-2 d-block"></i>
              <h5 className="card-title">Assinaturas</h5>
              <Link to="/assinaturas" className="btn btn-outline-primary btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>
        <div className="col-md-4 col-sm-6 mb-5">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body text-center">
              <i className="bi bi-cash-coin fs-1 text-success mb-2 d-block"></i>
              <h5 className="card-title">Pagamentos</h5>
              <Link to="/pagamentos" className="btn btn-outline-success btn-sm mt-2">Acessar</Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
