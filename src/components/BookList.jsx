import BookCard from "./BookCard";

export default function BookList({ books, showYear = false }) {
    if (books.length === 0) {
        return <p className="empty-state">No se encontraron libros con esos filtros.</p>;
    }

    return (
        <section className="books-grid">
            {books.map((book) => (
                <BookCard key={book.id} book={book} showYear={showYear} />
            ))}
        </section>
    );
}