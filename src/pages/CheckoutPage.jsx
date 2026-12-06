import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
    const { items, total, clearCart } = useCart();
    const { recordOrder } = useAuth();
    const navigate = useNavigate();

    const handleConfirm = () => {
        const created = recordOrder({ items, total });
        clearCart();
        alert(`¡Pedido ${created.id} confirmado por S/ ${total.toFixed(2)}!`);
        navigate("/profile");
    };

    return (
        <main className="catalog-container">
            <h2>Finalizar compra</h2>
            {items.length === 0 ? (
                <p>No tienes productos en el carrito.</p>
            ) : (
                <div className="login-card">
                    {items.map((i) => (
                        <p key={i.id}>{i.title} x{i.quantity} — S/ {(i.price * i.quantity).toFixed(2)}</p>
                    ))}
                    <hr />
                    <p className="book-price">Total a pagar: S/ {total.toFixed(2)}</p>
                    <button type="button" className="btn btn-primary" onClick={handleConfirm}>
                        Confirmar pedido
                    </button>
                </div>
            )}
        </main>
    );
}