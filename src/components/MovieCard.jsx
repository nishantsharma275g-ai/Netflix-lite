function MovieCard({ movie, isFavorite, onToggleFavorite }) {
    const imageBaseUrl = "https://image.tmdb.org/t/p/w342";

    return (
        <article className="movie-card">
            <div className="poster-wrapper">
                <img
                    src={
                        movie.poster_path
                            ? `${imageBaseUrl}${movie.poster_path}`
                            : "/placeholder-movie.jpg"
                    }
                    alt={movie.title}
                    loading="lazy"
                    decoding="async"
                />

                <button
                    className={`favorite-button ${isFavorite ? "is-favorite" : ""
                        }`}
                    onClick={() => onToggleFavorite(movie)}
                    aria-label={
                        isFavorite
                            ? `Remove ${movie.title} from favorites`
                            : `Add ${movie.title} to favorites`
                    }
                >
                    {isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div className="movie-info">
                <h2>{movie.title}</h2>

                <div className="movie-meta">
                    <span>
                        {movie.release_date
                            ? new Date(movie.release_date).getFullYear()
                            : "N/A"}
                    </span>

                    <span>⭐ {movie.vote_average.toFixed(1)}</span>
                </div>
            </div>
        </article>
    );
}

export default MovieCard;