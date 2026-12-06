import BookList from "../components/BookList";
import Loader from "../components/Loader";
import { useBooks } from "../hooks/useBooks";

export default function NewReleasesPage() {
    const { newReleases, loading } = useBooks();

    return (
        <main className="catalog-container">
            <h2>Novedades (Ordenadas por año)</h2>
            {loading ? <Loader text="Cargando novedades..." /> : <BookList books={newReleases} showYear />}
        </main>
    );
}