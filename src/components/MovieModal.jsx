import { X, Star, Calendar, Languages, Clapperboard } from "lucide-react";

function MovieModal({ movie, onClose }) {
  const image = movie.image
    ? movie.image.original
    : "https://placehold.co/800x450?text=No+Image";

  const rating = movie.rating.average ?? "N/A";
  const releaseDate = movie.premiered ?? "Unknown";
  const genres = movie.genres?.length ? movie.genres.join(", ") : "Not available";
  const summary = movie.summary
    ? movie.summary.replace(/<[^>]*>/g, "").trim()
    : "No summary available.";

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="movie-modal" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="modal-close-button" aria-label="Close details">
          <X size={18} />
        </button>

        <img src={image} alt={movie.name} className="modal-image" />

        <div className="modal-content">
          <div className="modal-header-row">
            <div>
              <p className="eyebrow">Featured title</p>
              <h2 className="movie-modal-title">{movie.name}</h2>
            </div>
            <span className="modal-rating-pill">
              <Star size={16} /> {rating}
            </span>
          </div>

          <div className="meta-grid">
            <div className="meta-box">
              <Calendar size={16} />
              <span>{releaseDate}</span>
            </div>
            <div className="meta-box">
              <Languages size={16} />
              <span>{movie.language ?? "Unknown"}</span>
            </div>
            <div className="meta-box">
              <Clapperboard size={16} />
              <span>{movie.status ?? "Unknown"}</span>
            </div>
          </div>

          <div className="info-stack">
            <p>
              <span className="info-label">Genres:</span> {genres}
            </p>
            <p>
              <span className="info-label">Language:</span> {movie.language ?? "Unknown"}
            </p>
            <p>
              <span className="info-label">Status:</span> {movie.status ?? "Unknown"}
            </p>
          </div>

          <div className="overview-block">
            <h3>Overview</h3>
            <p>{summary}</p>
          </div>

          <div className="modal-actions">
            <button onClick={onClose} className="modal-close-btn">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
