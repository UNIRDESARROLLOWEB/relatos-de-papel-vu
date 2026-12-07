import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import PurchaseHistory from "../components/PurchaseHistory.jsx";

export default function ProfilePage() {
    const { user, userOrders, logout } = useAuth();

    if (!user) {
        return (
            <main className="catalog-container">
                <h2>Perfil de usuario</h2>
                <p className="muted">Inicia sesión para ver tu perfil y el historial de tus pedidos.</p>
                <Link to="/login" className="btn btn-primary">Ir a iniciar sesión</Link>
            </main>
        )
    }

    return (
        <main className="catalog-container">
            <div className="profile-header">
                <div>
                    <h2>{user.name}</h2>
                    <p className="muted">{user.email}</p>
                </div>
                <button type="button" className="btn btn-danger" onClick={logout}>Cerrar sesión</button>
            </div>

            <section className="orders-section">
                <PurchaseHistory/>
            </section>
        </main>
    );
}