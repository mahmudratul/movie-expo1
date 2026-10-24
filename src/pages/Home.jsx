
import { Link } from "react-router";
function Home() {
  return (
<section>
  <div>
    <h1 className="text-4xl md:text-6xl font-bold mb-4">DISCOVER MOVIES</h1>
    <p className="mb-6 text-lg"> Explore and discover your favorite movies from around the world.</p>
    <Link to="/movies" className="btn btn-primary btn-lg">
          Explore Now
        </Link>
  </div>
</section>
  );
}

export default Home;