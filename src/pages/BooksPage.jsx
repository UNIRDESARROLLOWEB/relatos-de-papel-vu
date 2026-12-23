import BookList from "../components/BookList";
import Loader from "../components/Loader";
import SearchBar from "../components/SearchBar";
import { useBooks } from "../hooks/useBooks";

export default function BooksPage() {
    const {
        filteredBooks,
        genres,
        loading,
        search,
        setSearch,
        genre,
        setGenre,
        sortBy,
        setSortBy
    } = useBooks();

    return (
        <main className="catalog-container">
            <h2>Catálogo de todos los Libros</h2>
            <SearchBar
                value={search}
                onChange={setSearch}
                genre={genre}
                genres={genres}
                onGenreChange={setGenre}
                sortBy={sortBy}
                onSortChange={setSortBy}
            />
            {loading ? <Loader /> : <BookList books={filteredBooks} />}
        </main>
    );
}