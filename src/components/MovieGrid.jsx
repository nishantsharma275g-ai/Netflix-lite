import MovieCard from "./MovieCard";

function MovieGrid({
    movies,
    favorites,
    onToggleFavorite,
}) {
    if (movies.length === 0) {
        return (
            <p className="status-message">
                No movies found.
            </p>
        );
    }

    return (
        <section className="movie-grid">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                    isFavorite={favorites.some(
                        (favorite) => favorite.id === movie.id
                    )}
                    onToggleFavorite={onToggleFavorite}
                />
            ))}
        </section>
    );
}

export default MovieGrid;