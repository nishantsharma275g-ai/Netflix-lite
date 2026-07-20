import { useCallback, useEffect, useRef, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import {
    getPopularMovies,
    searchMovies,
} from "../services/tmdbApi";
import useDebounce from "../hooks/useDebounce";
import MoodMatcher from "../components/MoodMatcher";

function Home({
    favorites,
    onToggleFavorite,
}) {
    const [movies, setMovies] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(true);
    const [error, setError] = useState("");
    

    const observerRef = useRef(null);

    const debouncedQuery = useDebounce(
        searchQuery,
        500
    );

    useEffect(() => {
        const controller = new AbortController();

        async function fetchInitialMovies() {
            setLoading(true);
            setError("");
            setPage(1);
            setHasMore(true);

            try {
                const data = debouncedQuery.trim()
                    ? await searchMovies(
                        debouncedQuery,
                        1,
                        controller.signal
                    )
                    : await getPopularMovies(1);

                setMovies(data.results);
                setHasMore(
                    data.page < data.total_pages
                );
            } catch (error) {
                if (error.name !== "AbortError") {
                    setError("Failed to load movies.");
                    console.error(error);
                }
            } finally {
                setLoading(false);
            }
        }

        fetchInitialMovies();

        return () => {
            controller.abort();
        };
    }, [debouncedQuery]);

    const loadMoreMovies = useCallback(async () => {
        if (
            loadingMore ||
            !hasMore ||
            loading
        ) {
            return;
        }

        const nextPage = page + 1;

        setLoadingMore(true);

        try {
            const data = debouncedQuery.trim()
                ? await searchMovies(
                    debouncedQuery,
                    nextPage
                )
                : await getPopularMovies(nextPage);

            setMovies((previousMovies) => {
                const existingMovieIds = new Set(
                    previousMovies.map(
                        (movie) => movie.id
                    )
                );

                const newMovies = data.results.filter(
                    (movie) =>
                        !existingMovieIds.has(movie.id)
                );

                return [
                    ...previousMovies,
                    ...newMovies,
                ];
            });

            setPage(nextPage);
            setHasMore(
                data.page < data.total_pages
            );
        } catch (error) {
            console.error(
                "Failed to load more movies:",
                error
            );
        } finally {
            setLoadingMore(false);
        }
    }, [
        page,
        debouncedQuery,
        loadingMore,
        hasMore,
        loading,
    ]);

    useEffect(() => {
        const observer =
            new IntersectionObserver(
                (entries) => {
                    if (
                        entries[0].isIntersecting
                    ) {
                        loadMoreMovies();
                    }
                },
                {
                    rootMargin: "300px",
                }
            );

        const sentinel =
            observerRef.current;

        if (sentinel) {
            observer.observe(sentinel);
        }

        return () => {
            if (sentinel) {
                observer.unobserve(
                    sentinel
                );
            }
        };
    }, [loadMoreMovies]);

    return (
        <main className="app">
            <header className="app-header">
                <h1>Netflix Lite</h1>

                <p>
                    Discover your next favorite movie
                </p>

                <SearchBar
                    value={searchQuery}
                    onChange={setSearchQuery}
                />

                <MoodMatcher
                    onMovieRecommendation={(movieTitle) => {
                        setSearchQuery(movieTitle);
                    }}
                />
            </header>

            {loading && (
                <div className="loading-state">
                    <div className="spinner"></div>
                    <p>Loading movies...</p>
                </div>
            )}

            {error && (
                <div className="error-state">
                    <p>{error}</p>

                    <button
                        onClick={() =>
                            window.location.reload()
                        }
                    >
                        Try Again
                    </button>
                </div>
            )}

            {!loading && !error && (
                <>
                    <MovieGrid
                        movies={movies}
                        favorites={favorites}
                        onToggleFavorite={
                            onToggleFavorite
                        }
                    />

                    <div
                        ref={observerRef}
                        className="scroll-sentinel"
                    />

                    {loadingMore && (
                        <p className="status-message">
                            Loading more movies...
                        </p>
                    )}

                    {!hasMore && (
                        <p className="status-message">
                            No more movies to load.
                        </p>
                    )}
                </>
            )}
        </main>
    );
}

export default Home;