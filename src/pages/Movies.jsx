import { useEffect, useState } from "react";
import { Search, Sparkles } from "lucide-react";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";

function Movies() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function loadMovies() {
      try {
        setLoading(true);
        setError("");

        const isSearching = searchText.trim() !== "";
        let url = "https://api.tvmaze.com/shows";

        if (isSearching) {
          url = `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(searchText)}`;
        }

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error("Server problem: " + res.status);
        }

        const data = await res.json();
        const shows = isSearching ? data.map((item) => item.show) : data;
        setMovies(shows || []);
      } catch (err) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [searchText]);

  return (
    <section className="movies-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="movies-header">
          <div>
            <p className="section-kicker">
              <Sparkles size={14} /> Browse collection
            </p>
            <h1>Find your next watch.</h1>
          </div>
        </div>

        <label className="search-panel">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search shows, movies, or genres"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </label>

        {loading && <p className="state-message">Loading curated titles...</p>}
        {error && <p className="state-message error">Error: {error}</p>}
        {!loading && !error && movies.length === 0 && (
          <p className="state-message">No movies found.</p>
        )}

        <div className="results-summary">
          {!loading && !error && (
            <span>
              Showing <strong>{movies.length}</strong> {movies.length === 1 ? "title" : "titles"}
            </span>
          )}
        </div>

        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} onSeeDetails={setSelectedMovie} />
          ))}
        </div>
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </section>
  );
}

export default Movies;