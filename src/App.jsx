import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import { useState } from "react";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import useLocalStorage from "./hooks/useLocalStorage";
import "./App.css";
import Header from "./components/Header";

function App() {
  const [favorites, setFavorites] =
    useLocalStorage(
      "netflix-lite-favorites",
      []
    );

  const toggleFavorite = (movie) => {
    setFavorites(
      (previousFavorites) => {
        const alreadyFavorite =
          previousFavorites.some(
            (favorite) =>
              favorite.id === movie.id
          );

        if (alreadyFavorite) {
          return previousFavorites.filter(
            (favorite) =>
              favorite.id !== movie.id
          );
        }

        return [
          ...previousFavorites,
          movie,
        ];
      }
    );
  };

  return (
    <BrowserRouter>
      <Header favoritesCount={favorites.length} />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              favorites={favorites}
              onToggleFavorite={
                toggleFavorite
              }
            />
          }
        />

        <Route
          path="/favorites"
          element={
            <Favorites
              favorites={favorites}
              onToggleFavorite={
                toggleFavorite
              }
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;