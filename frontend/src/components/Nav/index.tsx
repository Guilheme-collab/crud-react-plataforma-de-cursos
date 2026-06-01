import { Link } from "react-router-dom";


export const Nav = () => {
    return (
        <>
            <nav className="navbar navbar-dark bg-dark">
                <div className="container">
                    <Link className="navbar-brand" to="/">⬅ Plataforma Cursos</Link>
                    <ul className="nav">
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">Home</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/trilhas">Trilhas</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/sobre">Sobre</Link>
                        </li>
                    </ul>
                </div>
            </nav>
        </>
    );
}
