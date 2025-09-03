import { useNavigate } from "react-router-dom";
import type { MovieType } from "../../api/Movie";
import { FuncRating } from "../../utils/FuncRating";
import "./style.css";

type FinderCardProps = MovieType;

export const FinderCard = ({
  id,
  title,
  genres,
  runtime,
  releaseYear,
  posterUrl,
  tmdbRating,
}: FinderCardProps) => {
  const navigate = useNavigate();

  const handleAboutFilm = () => {
    navigate(`/movie/${encodeURIComponent(id)}`);
  };

  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;
  const rating = Number(tmdbRating.toFixed(1));
  const ratingClass = FuncRating(rating);

  return (
    <li key={id} className="dropdown__item flex" onClick={handleAboutFilm}>
      <div
        className="dropdown__img"
        style={{ backgroundImage: `url(${posterUrl})` }}
      ></div>
      <div className="dropdown__content">
        <div className="dropdown__movieMeta flex">
          <span className={`dropdown__mark ${ratingClass}`}>{rating}</span>
          <span className="dropdown__releaseYear">{releaseYear}</span>
          <span className="dropdown__genre">{genres[0]}</span>
          <span className="dropdown__timeDuration">{`${hours}h ${minutes}m`}</span>
        </div>
        <h3 className="dropdown__title">{title}</h3>
      </div>
    </li>
  );
};