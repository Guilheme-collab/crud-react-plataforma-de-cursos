import { Link, useLocation } from "react-router-dom";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <>
            {/* Overlay para fechar ao clicar fora */}
            {isOpen && (
                <div 
                    className="sidebar-backdrop position-fixed top-0 start-0 w-100 h-100 bg-dark" 
                    style={{ opacity: 0.5, zIndex: 1040 }}
                    onClick={onClose}
                ></div>
            )}

            <div 
                className={`sidebar d-flex flex-column bg-dark text-white vh-100 p-0 ${isOpen ? 'open' : ''}`} 
                style={{ width: '250px', minWidth: '250px', zIndex: 1050 }}
            >
                {/* Brand & Botão Fechar Mobile */}
                <div className="sidebar-brand d-flex justify-content-between align-items-center px-3 py-3 border-bottom border-secondary">
                    <div className="d-flex align-items-center">
                        <i className="bi bi-mortarboard-fill me-2 fs-4 text-info"></i>
                        <span className="fw-bold fs-5">Guilherme.EDU</span>
                    </div>
                    <button className="btn btn-sm btn-outline-light border-0" onClick={onClose}>
                        <i className="bi bi-x-lg"></i>
                    </button>
                </div>

                {/* Nav */}
                <nav className="nav flex-column mt-2 px-2">
                    <Link
                        to="/"
                        onClick={onClose}
                        className={`nav-link rounded px-3 py-2 mb-1 ${isHome ? 'bg-secondary text-white' : 'text-white-50'}`}
                    >
                        <i className="bi bi-house-door me-2"></i>
                        Home
                    </Link>
                    <Link
                        to="/trilhas"
                        onClick={onClose}
                        className={`nav-link rounded px-3 py-2 mb-1 ${!isHome ? 'bg-secondary text-white' : 'text-white-50'}`}
                    >
                        <i className="bi bi-collection me-2"></i>
                        SG Cursos
                    </Link>
                </nav>

                {/* Footer */}
                <div className="mt-auto p-3 border-top border-secondary">
                    <small className="text-white-50">© 2026 Guilherme.EDU</small>
                </div>
            </div>
        </>
    );
};
