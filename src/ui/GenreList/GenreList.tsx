import './style.css';
import './media.css';
import { GenreCard } from "../GenreCard/GenreCard";
import { Genres } from '../../api/Genres';

export const GenreList = () => {
    const genres = Genres;

    return (
        <section className="genres section-offset">
            <div className="container genres__container">
                <h1 className="section-title genres__title">
                    Жанры фильмов
                </h1>
                <ul className="genre__list list-reset flex">
                    {genres.map((item, index) => (
                        <GenreCard genre={item} key={index} />
                    ))}
                </ul>
            </div>
        </section>
    )
}