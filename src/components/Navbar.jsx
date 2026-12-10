import { NavLink } from "react-router";
import { Clapperboard, Film } from "lucide-react";

function Navbar() {
  return (
    <header className="nav-shell">
      <nav className="navbar max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex-1">
          <NavLink to="/" className="brand-mark flex items-center gap-3">
            <span className="brand-icon">
              <Film size={18} />
            </span>
            <span className="brand-text">MovieExplorer</span>
          </NavLink>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/movies"
            className={({ isActive }) =>
              `nav-link ${isActive ? "nav-link-active" : ""}`
            }
          >
            <span className="flex items-center gap-2">
              <Clapperboard size={16} />
              Movies
            </span>
          </NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
