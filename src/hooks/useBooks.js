import { useEffect, useMemo, useState } from "react";
import { BOOKS } from "../data/books";

export function useBooks() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("Todos");
    const [sortBy, setSortBy] = useState("default");

    useEffect(() => {
        const timer = setTimeout(() => {
            setBooks(BOOKS);
            setLoading(false);
        }, 350);
        return () => clearTimeout(timer);
    }, []);

    const genres = useMemo(() => {
        const unique = new Set(books.map((b) => b.genre));
        return ["Todos", ...unique];
    }, [books]);

    const getFinalPrice = (book) => {
        return Number((book.price * (1 - (book.discount || 0) / 100)).toFixed(2));
    };

    const filteredBooks = useMemo(() => {
        const query = search.trim().toLowerCase();

        const list = books.filter((book) => {
            const matchesTitle = !query || book.title.toLowerCase().includes(query);
            const matchesGenre = genre === "Todos" || book.genre === genre;
            return matchesTitle && matchesGenre;
        });

        if (sortBy === "price-asc") {
            return [...list].sort((a, b) => getFinalPrice(a) - getFinalPrice(b));
        }
        if (sortBy === "price-desc") {
            return [...list].sort((a, b) => getFinalPrice(b) - getFinalPrice(a));
        }
        if (sortBy === "newest") {
            return [...list].sort((a, b) => b.publicationYear - a.publicationYear);
        }
        return list;
    }, [books, search, genre, sortBy]);

    const newReleases = useMemo(() => {
        return [...books].sort((a, b) => b.publicationYear - a.publicationYear);
    }, [books]);

    const offerBooks = useMemo(() => {
        return books.filter((book) => (book.discount || 0) > 0);
    }, [books]);

    const getBookById = (id) => {
        return BOOKS.find((book) => String(book.id) === String(id)) || null;
    };

    return {
        books,
        genres,
        filteredBooks,
        newReleases,
        offerBooks,
        loading,
        search,
        setSearch,
        genre,
        setGenre,
        sortBy,
        setSortBy,
        getFinalPrice,
        getBookById
    };
}