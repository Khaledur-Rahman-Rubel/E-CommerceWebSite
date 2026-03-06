import { useEffect, useState } from "react";
import { getAllMovies } from "../../data/movies";
import { getImgUrl } from "../../utils/movieUtility";

const ImageSlider = () => {
  const [movies, setMovies] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchedMovies = getAllMovies();
    setMovies(fetchedMovies);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % movies.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + movies.length) % movies.length);
  };

  if (!movies || movies.length === 0) {
    return <p className="text-center py-10">No movies available</p>;
  }

  return (
    <div className="relative w-full max-w-3xl mx-auto overflow-hidden rounded-lg shadow-lg">
      {/* Image */}
      <img
        src={getImgUrl(movies[current].cover)}
        alt={movies[current].title}
        className="w-full h-[400px] object-contain bg-gray-300 transition duration-500"
      />

      {/* Prev Button */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-4 -translate-y-1/2 bg-gray-800/50 text-white p-2 rounded-full hover:bg-gray-800"
      >
        ‹
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-4 -translate-y-1/2 bg-gray-800/50 text-white p-2 rounded-full hover:bg-gray-800"
      >
        ›
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-primary" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
