import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function BookCard({ book, showYear = false }) {
    const { addToCart } = useCart();
    const hasDiscount = (book.discount || 0) > 0;
    const finalPrice = Number((book.price * (1 - (book.discount || 0) / 100)).toFixed(2));

    return (
        <article className="book-card">
            <Link to={`/books/${book.id}`} className="book-card-link">
                <div className="book-cover-wrap">
                    <img src={book.cover} alt={book.title} />
                    {hasDiscount && <span className="discount-tag">-{book.discount}%</span>}
                </div>
                <div className="book-card-body">
                    <span className="badge">{book.genre}</span>
                    <h3>{book.title}</h3>
                    <p className="muted">{book.author}</p>
                    {showYear && <p className="muted">Año: {book.publicationYear}</p>}
                    <div className="price-row">
                        <span className="book-price">S/ {finalPrice.toFixed(2)}</span>
                        {hasDiscount && <span className="old-price">S/ {book.price.toFixed(2)}</span>}
                    </div>
                </div>
            </Link>
            <div className="book-card-footer">
                <button type="button" className="btn btn-primary btn-sm" onClick={() => addToCart(book)}>
                    + Carrito
                </button>
            </div>
        </article>
    );
}