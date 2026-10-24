import { Link } from "react-router";
import { Film } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar bg-base-100 shadow-sm px-5">
      <div className="flex-1">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold">
          <Film /> MovieExplorer
        </Link>
      </div>

      <div className="flex gap-3">
        <Link to="/" className="btn btn-ghost hidden sm:flex">
          Home
        </Link>
        <Link to="/movies" className="btn btn-primary">
          Movies
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
