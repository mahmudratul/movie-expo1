import { X, Star, Calendar } from "lucide-react";

function MovieModal({ movie, onClose }) {
  const image = movie.image
    ? movie.image.original
    : "https://placehold.co/800x450?text=No+Image";

  const rating = movie.rating.average ?? "N/A";

  const releaseDate = movie.premiered ?? "Unknown";

  const genres =
    movie.genres.length > 0 ? movie.genres.join(", ") : "Not available";

  const summary = movie.summary
    ? movie.summary.replace(/<[^>]*>/g, "")
    : "No summary available.";

  return (
    <div
      className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50"
      onClick={onClose}
    >
      <div
        className="bg-base-100 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="btn btn-circle btn-sm absolute top-2 right-2"
        >
          <X size={18} />
        </button>

        <img
          src={image}
          alt={movie.name}
          className="w-full h-64 object-cover rounded-t-lg"
        />

        <div className="p-5">
          <h2 className="text-3xl font-bold mb-3">{movie.name}</h2>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            <span className="flex items-center gap-1">
              <Star size={16} /> Rating: {rating}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={16} /> Release: {releaseDate}
            </span>
          </div>

          <p className="mb-2">
            <span className="font-bold">Genres:</span> {genres}
          </p>
          <p className="mb-2">
            <span className="font-bold">Language:</span>{" "}
            {movie.language ?? "Unknown"}
          </p>
          <p className="mb-4">
            <span className="font-bold">Status:</span>{" "}
            {movie.status ?? "Unknown"}
          </p>

          <h3 className="font-bold mb-1">Overview:</h3>
          <p className="mb-6">{summary}</p>

          <div className="text-right">
            <button onClick={onClose} className="btn btn-error">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieModal;
