import './style.css';
import './media.css';
import { useGenreSearch } from '../../hooks/useGenreSearch.tsx';
import { GenreMovieCard } from '../GenreMovieCard/GenreMovieCard';
import { useNavigate, useParams } from 'react-router-dom';
import { Loader } from '../Loader/Loader.tsx';
import { useMediaQuery } from 'react-responsive';
import { CarouselGenre } from '../CarouselGenre/CarouselGenre.tsx';

export const GenreMovieList = () => {
    const isSmall = useMediaQuery({ maxWidth: "750px" });
    const { filteredMovies, isLoading } = useGenreSearch();
    const { genreName } = useParams();
    const navigate = useNavigate();

    const handleBackClick = () => {
        navigate('/genres')
    }

    if (isLoading) {
        return <Loader size={20} />;
    }
    return (
        <section className='genre-movie section-offset'>
            <div className="container genre-movie__container">
                <h1 className='genre-movie__title section-title' onClick={handleBackClick}>
                    {genreName ? genreName.charAt(0).toUpperCase() + genreName.slice(1) : ''}
                </h1>

                {isSmall ? <CarouselGenre data={filteredMovies} />  :  <ul className='genre-movie__list list-reset flex'>
                    {filteredMovies.map((movie) => (
                        <GenreMovieCard key={movie.id} movie={movie} isLoading={isLoading} />
                    ))}
                </ul>}
               
            </div>
        </section>
    );
};