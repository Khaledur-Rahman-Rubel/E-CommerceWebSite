import { useEffect, useState } from "react";
import { getAllNewImages } from "../../data/newImage"; // adjust path to your data file
import NewProductCard from "./NewProductCard";

const NewProducts = () => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const fetchedMovies = getAllNewImages();
    setMovies(fetchedMovies);
  }, []);

  return (
    <div className="container mx-auto py-10">
      <h2 className="text-2xl font-bold mb-6">New Products</h2>
      <div className="grid gap-6 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
        {movies.map((movie) => (
          <NewProductCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default NewProducts;
