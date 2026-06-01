import { Link, useLocation } from "react-router-dom";

const tabs = [
    { path: "/usuarios", label: "Usuários" },
    { path: "/categorias", label: "Categorias" },
    { path: "/cursos", label: "Cursos" },
    { path: "/modulos", label: "Módulos" },
    { path: "/aulas", label: "Aulas" },
    { path: "/matriculas", label: "Matrículas" },
    { path: "/progresso", label: "Progresso Aulas" },
    { path: "/avaliacoes", label: "Avaliações" },
    { path: "/trilhas", label: "Trilhas" },
    { path: "/trilhacursos", label: "Trilhas Cursos" },
    { path: "/certificados", label: "Certificados" },
    { path: "/planos", label: "Planos" },
    { path: "/assinaturas", label: "Assinaturas" },
    { path: "/pagamentos", label: "Pagamentos" },
];

export const TabNav = () => {
    const location = useLocation();

    return (
        <div className="bg-light border-bottom px-3 pt-2">
            <div className="d-flex align-items-center mb-0 overflow-auto" style={{ whiteSpace: 'nowrap' }}>
                <span className="fw-bold text-dark me-3 fs-6 sticky-left bg-light pe-2">SG Cursos</span>
                <ul className="nav nav-tabs border-0 flex-nowrap">
                    {tabs.map((tab) => (
                        <li className="nav-item" key={tab.path}>
                            <Link
                                to={tab.path}
                                className={`nav-link text-nowrap ${location.pathname === tab.path ? 'active fw-semibold' : 'text-primary'}`}
                            >
                                {tab.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
