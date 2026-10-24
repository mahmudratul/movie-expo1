import { Star, Calendar } from "lucide-react";

function MovieCard({ movie, onSeeDetails }) {
  const poster = movie.image
    ? movie.image.medium
    : "https://placehold.co/210x295?text=No+Image";
  const rating = movie.rating.average ?? "N/A";
  const year = movie.premiered ? movie.premiered.slice(0, 4) : "Unknown";

  return (
    <div className="card bg-base-100 shadow-md">
      <figure>
        <img
          src={poster}
          alt={movie.name}
          className="w-full h-80 object-cover"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{movie.name}</h2>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <Star size={16} /> {rating}
          </span>
          <span className="flex items-center gap-1">
            <Calendar size={16} /> {year}
          </span>
        </div>

        <div className="card-actions">
          <button
            className="btn btn-primary btn-sm"
            onClick={() => onSeeDetails(movie)}
          >
            See Details
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
