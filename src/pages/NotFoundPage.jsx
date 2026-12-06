import { Link } from "react-router-dom";

export default function NotFoundPage() {
    return (
        <main className="catalog-container">
            <h2>404 — Página no encontrada</h2>
            <Link to="/" className="btn btn-primary">Ir al inicio</Link>
        </main>
    );
}