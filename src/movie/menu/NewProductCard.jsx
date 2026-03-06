import { getImgUrl } from "../../utils/movieUtility";
import Rating from "../Rating";

const NewProductCard = ({ movie }) => {
  return (
    <figure className="p-4 border border-black/10 shadow-xs dark:border-white/10 rounded-xl">
      <img
        className="w-full h-80 object-contain rounded-md bg-gray-100"
        src={getImgUrl(movie.cover)}
        alt={movie.title}
      />
      <figcaption className="pt-4">
        <h3 className="text-xl mb-1 font-semibold">{movie.title}</h3>
        <p className="text-[#575A6E] text-sm mb-2">{movie.genre}</p>
        <div className="flex items-center space-x-1 mb-5">
          <Rating value={movie.rating} />
        </div>
        <p className="text-lg font-bold text-gray-800 dark:text-gray-200">
          ৳{movie.price}
        </p>
      </figcaption>
    </figure>
  );
};

export default NewProductCard;
