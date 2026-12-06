import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartDrawer() {
    const { items, isOpen, setIsOpen, updateQuantity, removeItem, total } = useCart();

    if (!isOpen) return null;

    return (
        <aside className="cart-overlay">
            <div className="cart-drawer">
                <div className="cart-header">
                    <h3>Tu carrito</h3>
                    <button type="button" className="btn btn-secondary" onClick={() => setIsOpen(false)}>X</button>
                </div>

                {items.length === 0 ? (
                    <p className="muted">Tu carrito está vacío.</p>
                ) : (
                    <>
                        {items.map((item) => (
                            <div key={item.id} className="cart-item">
                                <div>
                                    <strong>{item.title}</strong>
                                    <p className="muted">S/ {item.price.toFixed(2)}</p>
                                </div>
                                <div className="cart-qty-controls">
                                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                    <span>{item.quantity}</span>
                                    <button type="button" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    <button type="button" className="btn-danger" onClick={() => removeItem(item.id)}>Quitar</button>
                                </div>
                            </div>
                        ))}
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>S/ {total.toFixed(2)}</span>
                        </div>
                        <Link to="/checkout" className="btn btn-primary" onClick={() => setIsOpen(false)}>
                            Ir a pagar
                        </Link>
                    </>
                )}
            </div>
        </aside>
    );
}