import { type FC } from 'react';
import type { MovieType } from '../../api/Movie';
import './style.css';
import { useNavigate } from 'react-router-dom';
import { Loader } from '../Loader';

type propsType = {
    movie: MovieType,
    isLoading: boolean
}

export const GenreMovieCard: FC<propsType> = ({ movie, isLoading }) => {

    const navigate = useNavigate();

    const handleAboutFilm = () => {
        navigate(`/movie/${encodeURIComponent(movie.id)}`);
    };


    if (isLoading) {
        return <Loader size={20} />;
    }

    return (<>
        <li className='genre-movie__item' onClick={handleAboutFilm}>
            <img src={movie.posterUrl ?? undefined} alt={movie.title} />
        </li>
    </>)
}