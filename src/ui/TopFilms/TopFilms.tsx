import "./style.css";
import "./media.css";

import { TopFilmCard } from "../TopFilmCard/TopFilmCard";
import type { MoviesType } from "../../api/Movie";
import { useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import { CarouselMobile } from "./CarouselMobile";

type TopFilmsProps = {
  data: MoviesType;
  refetch: () => void;
  onRendered?: () => void;
};

export const TopFilms = ({ data, onRendered }: TopFilmsProps) => {
  const isSmall = useMediaQuery({ maxWidth: "750px" });

  useEffect(() => {
    onRendered?.();
  }, [onRendered]);

  return (
    <section className="topFilms">
      <div className={`container topFilms__containerç`}>
        <h1 className="topFilms__title section-title">Топ 10&nbsp;фильмов</h1>
        {isSmall ? (
          <CarouselMobile data={data} />
        ) : (
          <ul className="topFilms__list list-reset flex">
            {data.map((movie, index) => (
              <TopFilmCard data={movie} key={movie.id} index={index} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};
