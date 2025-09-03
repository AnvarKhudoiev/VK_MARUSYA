import { useQuery } from "@tanstack/react-query";
import { useParams, useSearchParams } from "react-router-dom";
import { Movies, type MoviesType } from "../api/Movie";

type UseGenreSearchReturnType = {
  filteredMovies: MoviesType;
  searchGenre: string;
  handleSearchGenre: (name: string) => void;
  isLoading: boolean;
};

export const useGenreSearch = (): UseGenreSearchReturnType => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { genreName } = useParams();
  const searchGenre = searchParams.get("searchGenre") || genreName || "";

  const handleSearchGenre = (name: string) => {
    setSearchParams({ searchGenre: name });
  };

  const { data: films = [], isLoading } = useQuery({
    queryKey: ["movies"],
    queryFn: Movies,
  });

  const filteredMovies = searchGenre
    ? films.filter((movie) =>
        movie.genres.some((item) =>
          item.toLowerCase().includes(searchGenre.toLowerCase())
        )
      )
    : [];

  return { filteredMovies, searchGenre, handleSearchGenre, isLoading };
};