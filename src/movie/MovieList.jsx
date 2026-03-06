import { useEffect, useState } from "react";
import { getAllMovies } from "../data/movies";
import MovieCard from "./MovieCard";

const MovieList = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const movies = getAllMovies();
    setMovies(movies);
    setLoading(false);
  }, []);

  return (
    <div className="content">
      {loading ? (
        <div className="text-center py-10 text-lg font-semibold">
          Loading...
        </div>
      ) : (
        <div className="grid gap-2 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
};

export default MovieList;
