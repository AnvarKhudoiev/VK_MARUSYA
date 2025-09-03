import { useQuery } from "@tanstack/react-query";
import { getFavorites } from "../../api/Favorite";
import { Favorites } from "./Favorites";
import { Loader } from "../Loader";

const FetchFavorites = () => {
  const queryFavorites = useQuery({
    queryKey: ["favorites"],
    queryFn: getFavorites,
    retry: false
  });

  switch (queryFavorites.status) {
    case "success":
      return <Favorites data={queryFavorites.data}/>;
    case "error":
      return (
        <div>
          <span>Произошла ошибка :(</span>
          <button onClick={() => queryFavorites.refetch()}>Обновить</button>
        </div>
      );
    case "pending":
      return <Loader size={20} />;
  }
};

export default  FetchFavorites;