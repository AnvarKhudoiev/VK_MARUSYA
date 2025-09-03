import { useCallback, type FC } from "react";
import type { MovieType } from "../../api/Movie";
import { useNavigate } from "react-router-dom";
import "./style.css";
import { useMutation } from "@tanstack/react-query";
import { deleteFavorites } from "../../api/Favorite";
import { queryClient } from "../../api/queryClient";

type FavoriteCard = {
  data: MovieType;
  index: number;
};

export const FavoriteCard: FC<FavoriteCard> = ({ data, index }) => {
  const hasPaddingBottom = index >= 0 && index <= 4;
  const navigate = useNavigate();

  const handleAboutFilm = () => {
    navigate(`/movie/${encodeURIComponent(data.id)}`);
  };

  const mutationRemoveFavorite = useMutation({
    mutationFn: () => deleteFavorites(data.id),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
    onError() {
      console.log(mutationRemoveFavorite.error?.message);
    },
  });

  const handleDelete = useCallback(() => {
    mutationRemoveFavorite.mutate();
  }, [mutationRemoveFavorite]);

  return (
    <li className={`favorite__item ${hasPaddingBottom ? "favorite__pb" : ""}`}>
      <div className="favorite__img-wrapper">
        <div
          className="favorite__item-img"
          style={{
            backgroundImage: `url(${data.posterUrl})`,
          }}
          onClick={handleAboutFilm}
        />

        <button
          className="button__ics btn-reset favorite__index"
          onClick={handleDelete}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.5859 12L2.79297 4.20706L4.20718 2.79285L12.0001 10.5857L19.793 2.79285L21.2072 4.20706L13.4143 12L21.2072 19.7928L19.793 21.2071L12.0001 13.4142L4.20718 21.2071L2.79297 19.7928L10.5859 12Z"
              fill="black"
            />
          </svg>
        </button>
      </div>
    </li>
  );
};
