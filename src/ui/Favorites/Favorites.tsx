import './style.css';
import type { FC } from 'react';
import type { favoritesType } from '../../api/Favorite';
import { Carousel } from '../Carousel/Carousel';
import { useMediaQuery } from 'react-responsive';
import { FavoriteCard } from '../FavoriteCard/FavoriteCard';
import React from 'react';

type FavoritesProps = {
  data: favoritesType
}

export const Favorites: FC<FavoritesProps> = React.memo(({ data }) => {
  const isSmall = useMediaQuery({ maxWidth: "750px" });

  return (
    <>
      {isSmall ? <Carousel data={data} /> :
        <ul className="list-reset favorites__list flex">
          {data.map((item, index) => (
            <FavoriteCard data={item} key={index} index={index} />
          ))}
        </ul>}
    </>
  )
});
