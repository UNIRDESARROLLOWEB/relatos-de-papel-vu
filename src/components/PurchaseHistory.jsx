import {useAuth} from "../context/AuthContext.jsx";

function PurchaseHistory(){
    const { user, userOrders, logout } = useAuth();
    return <>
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
    </>
}
export default PurchaseHistory;