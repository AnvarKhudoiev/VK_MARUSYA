import type { MovieType } from "../../api/Movie";
import "./style.css";
import { useNavigate } from "react-router-dom";

type PropsType = {
  data: MovieType;
  index: number;
};

export const TopFilmCard = ({ data, index }: PropsType) => {
  const hasPaddingBottom = index >= 0 && index <= 4;
  const navigate = useNavigate();

  const handleAboutFilm = () => {
    navigate(`/movie/${encodeURIComponent(data.id)}`);
  };

  return (
    <div className={`topFilms__item ${hasPaddingBottom ? "topFilms__pb" : ""}`}>
      <div className="topFilms__img-wrapper">
        <div
          className="topFilms__item-img"
          style={{
            backgroundImage: `url(${data.posterUrl})`,
          }}
          onClick={handleAboutFilm}
        />
        <span className="topFilms__index">{index + 1}</span>
      </div>
    </div>
  );
};