import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Movies } from "../../api/Movie";
import { useState, useEffect, useRef, type ChangeEvent } from "react";
import { FinderCard } from "../FinderCard/FinderCard";
import "./style.css";
import "./media.css";
import { useFavoriteCloseContext } from "../../hooks/useFavoriteContext";
import { useMediaQuery } from "react-responsive";
import FinderCarousel from "../FinderCarousel/FinderCarousel";



export const Finder = () => {
  const isSmall = useMediaQuery({ maxWidth: 750 });
  const [searchParams, setSearchParams] = useSearchParams();
  const searchTitle = searchParams.get("searchTitle") || "";
  const [showDropdown, setShowDropdown] = useState(false);

  const { setIsFinder } = useFavoriteCloseContext();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleSearchTitle = (event: ChangeEvent<HTMLInputElement>): void => {
    const { value } = event.target;
    setSearchParams({ searchTitle: value });
    setShowDropdown(true);
  };

  const handleClose = () => {
    setSearchParams({ searchTitle: "" });
    setIsFinder(false);
    setShowDropdown(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data: films = [] } = useQuery({
    queryKey: ["movies"],
    queryFn: Movies,
  });

  const filteredMovies = searchTitle
    ? films.filter((movie) =>
      movie.title.toLowerCase().includes(searchTitle.toLowerCase())
    )
    : [];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="nav__form" ref={dropdownRef}>
      <div className="input__content flex">
        <input
          type="text"
          className="nav__form-input"
          placeholder="Поиск"
          value={searchTitle}
          onChange={handleSearchTitle}
          onFocus={() => setShowDropdown(true)}
        />
        <div className="input__close" onClick={handleClose}>
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="white"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z" />
          </svg>
        </div>
      </div>

      {showDropdown && filteredMovies.length > 0 && (
        isSmall ? (
          <FinderCarousel
           movies={filteredMovies} />
        ) : (
          <ul className="dropdown list-reset">
            {filteredMovies.map((movie) => (
              <FinderCard {...movie} key={movie.id} />
            ))}
          </ul>
        )
      )}

      {showDropdown && filteredMovies.length === 0 && searchTitle && (
        <div className="dropdown__empty">Ничего не найдено</div>
      )}
    </div>
  );
};