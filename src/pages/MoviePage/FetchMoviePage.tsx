import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getMovieById } from "../../api/Movie";
import { MoviePapge } from "./MoviePage";
import { Loader } from "../../ui/Loader";

export const FetchMoviePage = () => {
  const { id } = useParams();

  const queryMovie = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieById(Number(id)),
  });

  switch (queryMovie.status) {
    case "success":
      return <MoviePapge data={queryMovie.data} />;
    case "error":
      return (
        <div>
          <span>Произошла ошибка :(</span>
          <button onClick={() => queryMovie.refetch}>{queryMovie.error.message}</button>
        </div>
      );
    case "pending":
      return <Loader size={20}/>;
  }
};
