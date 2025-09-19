import "./Favorites.css"
import { useMovieContext } from "../contexts/MovieContext"
import MovieCard from "../../../components/MovieCard"
function Favorites() {
  const { favorites } = useMovieContext();

  if (favorites.length > 0) {
    return (
      <div>
        <h2>Your Favorite Movies</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-empty">
      <h2>Nothing yet</h2>
      <p>Start adding favorites and they will appear here</p>
    </div>
  );
}

export default Favorites;