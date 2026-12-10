import { Star, Calendar, Play } from "lucide-react";

function MovieCard({ movie, onSeeDetails }) {
  const poster = movie.image
    ? movie.image.medium
    : "https://placehold.co/210x295?text=No+Image";
  const rating = movie.rating.average ?? "N/A";
  const year = movie.premiered ? movie.premiered.slice(0, 4) : "Unknown";
  const genres = movie.genres?.slice(0, 2).join(" • ") || "Drama";

  return (
    <article className="movie-card">
      <div className="movie-card-image-wrap">
        <img src={poster} alt={movie.name} className="movie-card-image" />
        <div className="movie-card-overlay">
          <span className="movie-card-badge">{year}</span>
        </div>
      </div>

      <div className="movie-card-body">
        <div className="movie-card-meta">
          <span className="meta-pill">
            <Star size={14} /> {rating}
          </span>
          <span className="meta-pill muted">{genres}</span>
        </div>

        <h2 className="movie-card-title">{movie.name}</h2>

        <div className="movie-card-footer">
          <span className="movie-card-year">
            <Calendar size={14} /> {year}
          </span>
          <button className="movie-detail-button" onClick={() => onSeeDetails(movie)}>
            <Play size={14} />
            Details
          </button>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;
