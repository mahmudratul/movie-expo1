import { useEffect, useState } from "react";
import { Search } from "lucide-react";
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
          url = "https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(searchText);
        }

        const res = await fetch(url);

        if (!res.ok) {
          throw new Error("Server problem: " + res.status);
        }

        const data = await res.json();

        if (isSearching) {
          const shows = data.map((item) => item.show);
          setMovies(shows);
        } else {
          setMovies(data);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, [searchText]);

  return (
    <div className="p-5">
      <label className="input input-bordered flex items-center gap-2 w-full max-w-xl mx-auto mb-6">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search for a movie..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          className="grow"
        />
      </label>

        {loading && <p className="text-center text-xl">Loading...</p>}

      {error && <p className="text-center text-xl text-red-500">Error: {error}</p>}

      {!loading && !error && movies.length === 0 && 
      (
        <p className="text-center text-xl">No movies found.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onSeeDetails={setSelectedMovie}
          />
        ))}
      </div>

            {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </div>
  );
}

export default Movies;