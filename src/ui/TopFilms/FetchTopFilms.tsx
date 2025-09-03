import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { TopTenMovies } from "../../api/Movie";
import { Loader } from "../Loader/Loader";
import { TopFilms } from "./TopFilms";
import type { MovieType } from "../../api/Movie";

type PropsType = {
  onRendered?: () => void;
};

export const FetchTopFilms = ({ onRendered }: PropsType) => {
  const [validMovies, setValidMovies] = useState<MovieType[] | null>(null);

  const queryTopFilms = useQuery({
    queryKey: ["movies", "top10"],
    queryFn: TopTenMovies,
    enabled: false, 
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  useEffect(() => {
    let cancelled = false;

    const fetchUntilValid = async () => {
      while (!cancelled) {
        const result = await queryTopFilms.refetch();
        if (result.status === "success") {
          const filtered = result.data.filter((movie) => movie.posterUrl);
          if (filtered.length === 10) {
            if (!cancelled) {
              setValidMovies(filtered);
            }
            return;
          }
        }
        await new Promise((res) => setTimeout(res, 500));
      }
    };

    fetchUntilValid();

    return () => {
      cancelled = true;
    };
  }, []);

  if (!validMovies) return <Loader size={20} />;

  return (
    <TopFilms
      data={validMovies}
      refetch={queryTopFilms.refetch}
      onRendered={onRendered}
    />
  );
};