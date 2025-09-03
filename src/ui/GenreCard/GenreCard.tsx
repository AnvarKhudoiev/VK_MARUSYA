import { useCallback, useState, type FC } from "react";
import './style.css';
import { useGenreSearch } from "../../hooks/useGenreSearch.tsx";
import { useNavigate } from "react-router-dom";
import React from "react";

type GenreType = {
    genre: string;
};

export const GenreCard: FC<GenreType> = React.memo(({ genre }) => {

    const { handleSearchGenre } = useGenreSearch();
    const [isLoaded, setLoaded] = useState(false);
    const navigate = useNavigate();

    const handleClick = () => {
        handleSearchGenre(genre);
        navigate(`/genres/${genre.toLowerCase()}`);
    };

    const handleLoadImg = useCallback(() => setLoaded(true), []);

    return (
        <li
            className="genre__item"
            onClick={handleClick}
            style={{ display: isLoaded ? "block" : "none" }}
        >
            <img
                src={`/genres/${genre}.png`}
                alt={genre}
                onLoad={handleLoadImg}
            />
            <div className="genre__content">
                <h3 className="genre__title section-title">{genre}</h3>
            </div>
        </li>
    );
});