export default function SearchBar({
                                      value,
                                      onChange,
                                      genre = "Todos",
                                      genres = ["Todos"],
                                      onGenreChange,
                                      sortBy = "default",
                                      onSortChange
                                  }) {
    return (
        <div className="filters-toolbar">
            <input
                type="text"
                className="search-bar"
                placeholder="Buscar libro por título..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />

            {onGenreChange && (
                <select
                    className="filter-select"
                    value={genre}
                    onChange={(e) => onGenreChange(e.target.value)}
                    aria-label="Filtrar por género"
                >
                    {genres.map((g) => (
                        <option key={g} value={g}>
                            {g === "Todos" ? "Todos los géneros" : g}
                        </option>
                    ))}
                </select>
            )}

            {onSortChange && (
                <select
                    className="filter-select"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    aria-label="Ordenar libros"
                >
                    <option value="default">Ordenar por</option>
                    <option value="price-asc">Precio: menor a mayor</option>
                    <option value="price-desc">Precio: mayor a menor</option>
                    <option value="newest">Más recientes</option>
                </select>
            )}

            {(value || genre !== "Todos" || sortBy !== "default") && (
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                        onChange("");
                        if (onGenreChange) onGenreChange("Todos");
                        if (onSortChange) onSortChange("default");
                    }}
                >
                    Limpiar
                </button>
            )}
        </div>
    );
}