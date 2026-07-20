const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const BASE_URL = "https://api.themoviedb.org/3";

export async function getPopularMovies(page = 1, signal) {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}&include_adult=false`,
    { signal }
  );

  return response.json();
}

export async function searchMovies(
  query,
  page = 1,
  signal
) {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(
      query
    )}&page=${page}&include_adult=false`,
    { signal }
  );

  return response.json();
}
export function filterSafeMovies(movies) {
  return movies.filter(
    (movie) => movie.adult !== true
  );
}