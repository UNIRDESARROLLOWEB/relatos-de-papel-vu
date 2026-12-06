import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProfilePage() {
    const { user, userOrders, logout } = useAuth();

    if (!user) {
        return (
            <main className="catalog-container">
                <h2>Perfil de usuario</h2>
                <p className="muted">Inicia sesión para ver tu perfil y el historial de tus pedidos.</p>
                <Link to="/login" className="btn btn-primary">Ir a iniciar sesión</Link>
            </main>
        );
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
                <h3>Historial de pedidos ({userOrders.length})</h3>
                {userOrders.length === 0 ? (
                    <p className="muted">Aún no has realizado compras en esta sesión.</p>
                ) : (
                    <div className="orders-list">
                        {userOrders.slice(0,5).map((order) => (
                            <article key={order.id} className="order-card">
                                <div className="order-top">
                                    <strong>{order.id}</strong>
                                    <span className="muted">{order.date}</span>
                                </div>
                                <ul className="order-items">
                                    {order.items.map((item) => (
                                        <li key={item.id}>
                                            {item.title} × {item.quantity} — S/ {(item.price * item.quantity).toFixed(2)}
                                        </li>
                                    ))}
                                </ul>
                                <p className="book-price">Total: S/ {order.total.toFixed(2)}</p>
                            </article>
                        ))}
                    </div>
                )}
            </section>
        </main>
    );
}