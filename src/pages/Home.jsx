import { ArrowRight, Sparkles, Star, Tv } from "lucide-react";
import { Link } from "react-router";

function Home() {
  return (
    <section className="hero-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-badge">
              <Sparkles size={16} /> Curated picks for every mood
            </span>
            <h1>Discover your next favorite movie.</h1>
            <p>
              Explore trending shows, hidden gems, and cinematic classics—all in one
              beautifully simple movie hub.
            </p>

            <div className="hero-actions">
              <Link to="/movies" className="primary-action">
                Explore Now
                <ArrowRight size={18} />
              </Link>
              <Link to="/movies" className="secondary-action">
                Browse Library
              </Link>
            </div>

            <div className="stats-row">
              <div className="stat-card">
                <Star size={18} />
                <div>
                  <strong>4.8/5</strong>
                  <span>Average rating</span>
                </div>
              </div>
              <div className="stat-card">
                <Tv size={18} />
                <div>
                  <strong>1200+</strong>
                  <span>Titles indexed</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-panel">
            <div className="panel-card panel-main">
              <p className="panel-label">Tonight&apos;s pick</p>
              <h3>Midnight Cinema</h3>
              <div className="panel-meta">
                <span>Drama</span>
                <span>⭐ 8.9</span>
              </div>
            </div>
            <div className="panel-card panel-accent">
              <p className="panel-label">Fresh arrivals</p>
              <h3>Thriller</h3>
              <div className="panel-meta">
                <span>New this week</span>
                <span>🔥 24</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;