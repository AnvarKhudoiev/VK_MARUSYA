import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/swiper-bundle.css';
import './styles.css';
import { Pagination } from 'swiper/modules';
import { useNavigate } from 'react-router-dom';
import { FuncRating } from '../../utils/FuncRating';
import type { MovieType } from '../../api/Movie';

export default function FinderCarousel({ movies }: { movies: MovieType[] }) {
    const navigate = useNavigate();

    return (
        <Swiper
            slidesPerView={'auto'}
            spaceBetween={20}
            modules={[Pagination]}
            className="mySwiper"
        >
            {movies.map((movie) => {
                const hours = (Math.floor(movie.runtime / 60));
                const minutes = movie.runtime % 60;
                const rating = Number(movie.tmdbRating.toFixed(1));
                const ratingClass = FuncRating(rating);



                const handleAboutFilm = () => {
                    navigate(`/movie/${encodeURIComponent(movie.id)}`);
                };

                return (
                    <SwiperSlide key={movie.id} style={{ width: '200px' }} onClick={handleAboutFilm}>
                        <div
                            className="carousel-fn__img"
                            style={{ backgroundImage: `url(${movie.posterUrl})` }}
                        ></div>
                        <div className="dropdown__content">
                            <div className="carousel-fn__movieMeta flex">
                                <span className={`dropdown__mark ${ratingClass}`}>{rating}</span>
                                <span className="dropdown__releaseYear">{movie.releaseYear}</span>
                                <span className="dropdown__genre">{movie.genres[0]}</span>
                                <span className="dropdown__timeDuration">
                                    {`${hours}h ${minutes}m`}
                                </span>
                            </div>
                            <h3 className="dropdown__title">{movie.title}</h3>
                        </div>
                    </SwiperSlide>
                );
            })}
        </Swiper>
    );
}