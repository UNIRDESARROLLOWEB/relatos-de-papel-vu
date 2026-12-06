import { Link } from "react-router-dom";
import { TEAM_MEMBERS } from "../data/teamMembers";

export default function LandingPage() {
    return (
        <main className="landing-hero">
            <h1>Bienvenido a Relatos de Papel</h1>
            <p>
                Tu librería digital independiente. Explora nuestro catálogo, filtra por título y descubre las últimas novedades editoriales.
            </p>
            <div className="hero-actions">
                <Link to="/books" className="btn btn-primary">Explorar catálogo</Link>
                <Link to="/new" className="btn btn-secondary">Ver novedades</Link>
            </div>

            <section className="team-card">
                <h3>Integrantes del proyecto</h3>
                <ul className="team-list">
                    {TEAM_MEMBERS.map((m) => (
                        <li key={m.id}>
                            <strong>{m.name}</strong>: {m.role}
                        </li>
                    ))}
                </ul>
            </section>
        </main>
    );
}