import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Watchlist from "./pages/Watchlist";
import MovieDetails from "./pages/MovieDetails";

import { getPopularMovies, searchMovies } from "./services/movieService";
import LoadingSpinner from "./components/LoadingSpinner";
import ErrorMessage from "./components/ErrorMessage";

import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load popular movies on first render
  useEffect(() => {
    async function loadPopularMovies() {
      try {
        setLoading(true);
        setError("");
        const results = await getPopularMovies();
        setMovies(results);
      } catch (err) {
        setError(err?.message || "Failed to load movies");
      } finally {
        setLoading(false);
      }
    }

    loadPopularMovies();
  }, []);

  // Called by Header search bar
  async function handleSearch(query) {
    const trimmed = query.trim();

    if (!trimmed) {
      setSearchResults(null); // go back to popular movies
      return;
    }

    try {
      setLoading(true);
      setError("");
      const results = await searchMovies(trimmed);
      setSearchResults(results);
    } catch (err) {
      setError(err?.message || "Search failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <Header onSearch={handleSearch} />

      {loading && <LoadingSpinner message="Loading movies..." />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <Routes>
          <Route
            path="/"
            element={<Home movies={searchResults ?? movies} />}
          />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
        </Routes>
      )}
    </div>
  );
}

export default App;

