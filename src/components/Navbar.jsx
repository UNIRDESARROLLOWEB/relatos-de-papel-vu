import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const { totalCount, setIsOpen } = useCart();

    return (
        <header className="navbar">
            <Link to="/" className="navbar-brand">Relatos de Papel</Link>
            <nav className="navbar-links">
                <Link to="/books">Catálogo</Link>
                <Link to="/offers">Ofertas</Link>
                <Link to="/new">Novedades</Link>
                <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(true)}>
                    Carrito ({totalCount})
                </button>
                {user ? (
                    <>
                        <Link to="/profile" className="nav-user-link">Perfil ({user.name.split(" ")[0]})</Link>
                        <button type="button" className="btn btn-danger" onClick={logout}>Salir</button>
                    </>
                ) : (
                    <Link to="/login" className="btn btn-primary">Ingresar</Link>
                )}
            </nav>
        </header>
    );
}