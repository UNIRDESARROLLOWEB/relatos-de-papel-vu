import BookList from "../components/BookList";
import Loader from "../components/Loader";
import { useBooks } from "../hooks/useBooks";

export default function OffersPage() {
    const { offerBooks, loading } = useBooks();

    return (
        <main className="catalog-container">
            <h2>Ofertas Especiales</h2>
            <p className="muted">Libros seleccionados con descuento directo.</p>
            {loading ? <Loader text="Cargando ofertas..." /> : <BookList books={offerBooks} />}
        </main>
    );
}