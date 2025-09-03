import './media.css';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { useEffect, useRef, useState, type FC } from "react";
import type { MoviesType } from "../../api/Movie";
import { TopFilmCard } from "../TopFilmCard/TopFilmCard";

type PropsType = {
  data: MoviesType;
};

export const CarouselMobile: FC<PropsType> = ({ data }) => {

  const percent = 0.2;
  const section = useRef<HTMLDivElement>(null);
  const [padding, setPadding] = useState(0);

  const syncState = () => {
    const { current } = section;
    if (current) {
      setPadding(current.offsetWidth * percent);
    }
  };

  useEffect(syncState, []);

  const items = data.map((movie, index) => (
    <div key={movie.id} className="carousel-cont">
      <TopFilmCard data={movie} index={index} />
    </div>
  ));

  return (

    <div ref={section}>
      <AliceCarousel
        infinite
        mouseTracking
        items={items}
        paddingRight={padding}
        onResized={syncState}
        disableDotsControls
        disableButtonsControls
      />
    </div>
  );
};