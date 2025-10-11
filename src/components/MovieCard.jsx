import noMovie from "/no-movie.png";
import star from "/star.svg";

const MovieCard = ({ poster, lang, title, rating }) => {
  return (
    <div className="Movie-Card">
      <img
        src={poster ? `http://image.tmdb.org/t/p/w500/${poster}` : noMovie}
        className="rounded-lg h-auto w-full"
        alt={title}
      />
      <p className="font-bold tracking-normal">{title}</p>
      <div className="mt-2 flex flex-row items-center flex-wrap gap-2">
        <img src={star} alt="rating star" className="size-4 object-contain" />
        <b>{rating ? rating.toFixed(1) : "N/A"}</b>
        <span className="text-gray-100 capitalize text-base font-medium ">
          {lang}
        </span>
      </div>
    </div>
  );
};

export default MovieCard;
