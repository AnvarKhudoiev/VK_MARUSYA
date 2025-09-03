import { useCallback, useEffect, useState, type FC } from "react";
import type { MovieType } from "../../api/Movie";
import "./style.css";
import "./media.css";
import { FuncRating } from "../../utils/FuncRating";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { deleteFavorites, postFavorites } from "../../api/Favorite";
import { queryClient } from "../../api/queryClient";
import { useFavorites } from "../../hooks/useFavorites";
import React from "react";
import { preloadImage } from "../../utils/preloadImg";
import { useAuth } from "../../hooks/useAuth";

type Props = {
  data: MovieType;
  isOnMoviePage?: boolean;
  refetch?: () => void;
  onRendered?: () => void;
};

const Treiler = React.lazy(() => import('../Treiler/Treiler'))

export const Recommended: FC<Props> = React.memo(({ data, isOnMoviePage, refetch, onRendered }) => {
const runtime = data.runtime;
const hours = Math.floor(runtime / 60);
const minutes = runtime % 60;
const rating = Number(data.tmdbRating.toFixed(1));
const ratingClass = FuncRating(rating);

const { isAuthenticated } = useAuth();

const { data: favorites } = useFavorites();
const isFavorite = favorites?.some((fav) => fav.id === data.id) ?? false;

const [isOpenVideo, setIsOpenVideo] = useState(false);
const [imageLoaded, setImageLoaded] = useState(false);
const navigate = useNavigate();

const handleImageLoad = useCallback(() => {
  setImageLoaded(true);
}, []);

useEffect(() => {
  if (imageLoaded) {
    onRendered?.(); 
    if (data.backdropUrl) {
      preloadImage(data.backdropUrl); 
    }
  }
}, [imageLoaded, onRendered, data]);


  const handleRefetch = useCallback(() => {
    refetch?.();
  }, [refetch]);

  const mutationPostFavorite = useMutation({
    mutationFn: () => postFavorites(data.id),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const mutationRemoveFavorite = useMutation({
    mutationFn: () => deleteFavorites(data.id),
    onSuccess() {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const handleFavorites = useCallback(() => {
    if (isFavorite) {
      mutationRemoveFavorite.mutate();
    } else {
      mutationPostFavorite.mutate();
    }
  }, [isFavorite, mutationPostFavorite, mutationRemoveFavorite]);

  const handleAboutFilm = useCallback(() => {
    navigate(`/movie/${encodeURIComponent(data.id)}`);
  }, [navigate, data.id]);

  const handleVideo = useCallback(() => {
    setIsOpenVideo(true);
  }, []);

  return (
    <>
      <section className="recommended ">
        <div className="container recommended__container">
          <div className="recommended__left-content flex">
            <div className="recommended__text">
              <div className="recommended__movieMeta flex">
                <span className={`recommended__mark ${ratingClass}`}>
                  {rating}
                </span>
                <span className="recommended__releaseYear">
                  {data.releaseYear}
                </span>
                <span className="recommended__genre">{data.genres[0]}</span>
                <span className="recommended__timeDuration">{`${hours}h ${minutes}m`}</span>
              </div>
              <h1 className="recommended__title">{data.title}</h1>
              <p className="recommended__descr">{data.plot}</p>
            </div>
            <div className="recommended__btn flex">
              <button className="btn-reset btn-treiler" onClick={handleVideo}>Трейлер</button>
              <button className={`btn-reset btn-about ${isOnMoviePage ? "btn-none" : ""}`} onClick={handleAboutFilm}>
                О&nbsp;фильме
              </button>
              {isAuthenticated && 
                <button className="btn btn-reset btn-icon" onClick={handleFavorites}>
                  {isFavorite ? (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      xmlns="http://www.w3.org/2000/svg"
                      style={{ color: "#B4A9FF" }}
                    >
                      <path
                        d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3Z"
                        fill="currentColor"
                      />
                    </svg>
                  ) : (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M16.5 3C19.5376 3 22 5.5 22 9C22 16 14.5 20 12 21.5C9.5 20 2 16 2 9C2 5.5 4.5 3 7.5 3C9.35997 3 11 4 12 5C13 4 14.64 3 16.5 3ZM12.9339 18.6038C13.8155 18.0485 14.61 17.4955 15.3549 16.9029C18.3337 14.533 20 11.9435 20 9C20 6.64076 18.463 5 16.5 5C15.4241 5 14.2593 5.56911 13.4142 6.41421L12 7.82843L10.5858 6.41421C9.74068 5.56911 8.5759 5 7.5 5C5.55906 5 4 6.6565 4 9C4 11.9435 5.66627 14.533 8.64514 16.9029C9.39 17.4955 10.1845 18.0485 11.0661 18.6038C11.3646 18.7919 11.6611 18.9729 12 19.1752C12.3389 18.9729 12.6354 18.7919 12.9339 18.6038Z"
                        fill="white"
                      />
                    </svg>
                  )}
                </button>
                }
              <button className={`btn btn-reset btn-icon ${isOnMoviePage ? "btn-none" : ""}`} onClick={handleRefetch}>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 4C14.7486 4 17.1749 5.38626 18.6156 7.5H16V9.5H22V3.5H20V5.99936C18.1762 3.57166 15.2724 2 12 2C6.47715 2 2 6.47715 2 12H4C4 7.58172 7.58172 4 12 4ZM20 12C20 16.4183 16.4183 20 12 20C9.25144 20 6.82508 18.6137 5.38443 16.5H8V14.5H2V20.5H4V18.0006C5.82381 20.4283 8.72764 22 12 22C17.5228 22 22 17.5228 22 12H20Z"
                    fill="white"
                  />
                </svg>
              </button>
            </div>
          </div>

          <div className="reccommended__right-content">
            <img
              src={data.backdropUrl ?? undefined}
              alt={data.title}
              onLoad={handleImageLoad}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>
      </section>
      {isOpenVideo && (
        <Treiler
          treilerUrl={data.trailerUrl}
          onClose={() => setIsOpenVideo(false)}
        />
      )}
    </>
  );
});