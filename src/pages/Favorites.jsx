import "../css/Favorites.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../components/MovieCard";
import { use } from "react";

function Favorites() {
  const {favorites}= useMovieContext();

  if(favorites){
    return (
    <div className="favorites">
      <h2>Your Favorites</h2>
    <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
        </div>
    );

  }

function Favorites() {
  return (
    <div className="favorite-empty">
      <h2>No favorite Movies Yet</h2>
      <p>Start adding movies to your favorites and they will appear here</p>
    </div>
  );
}
}
export default Favorites;
