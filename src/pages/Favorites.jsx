import MovieGrid from "../components/MovieGrid";

function Favorites({
  favorites,
  onToggleFavorite,
}) {
  return (
    <main className="app">
      <header className="app-header">
        <h1>My Favorites</h1>
        <p>Your saved movies</p>
      </header>

      <MovieGrid
        movies={favorites}
        favorites={favorites}
        onToggleFavorite={onToggleFavorite}
      />
    </main>
  );
}

export default Favorites;