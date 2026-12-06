import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useBooks } from "../hooks/useBooks";

export default function BookDetailPage() {
    const { id } = useParams();
    const { getBookById } = useBooks();
    const { addToCart } = useCart();
    const book = getBookById(id);

    if (!book) {
        return (
            <main className="catalog-container">
                <h2>Libro no encontrado</h2>
                <Link to="/books" className="btn btn-secondary">Volver al catálogo</Link>
            </main>
        );
    }

    const hasDiscount = (book.discount || 0) > 0;
    const finalPrice = Number((book.price * (1 - (book.discount || 0) / 100)).toFixed(2));

    return (
        <main className="catalog-container detail-grid">
            <img src={book.cover} alt={book.title} className="detail-cover" />
            <div>
                <span className="badge">{book.genre}</span>
                {hasDiscount && <span className="badge badge-offer">-{book.discount}% OFF</span>}
                <h2>{book.title}</h2>
                <p className="muted">Autor: {book.author} · Año: {book.publicationYear}</p>
                <p className="detail-synopsis">{book.synopsis}</p>
                <div className="price-row">
                    <span className="book-price">S/ {finalPrice.toFixed(2)}</span>
                    {hasDiscount && <span className="old-price">S/ {book.price.toFixed(2)}</span>}
                </div>
                <div className="hero-actions">
                    <button type="button" className="btn btn-primary" onClick={() => addToCart(book)}>
                        Añadir al carrito
                    </button>
                    <Link to="/books" className="btn btn-secondary">Volver</Link>
                </div>
            </div>
        </main>
    );
}