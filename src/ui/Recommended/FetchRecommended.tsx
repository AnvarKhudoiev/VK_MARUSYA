import { useQuery } from "@tanstack/react-query";
import { randomMovie } from "../../api/Movie";
import { Recommended } from "./Recommended";
import { Loader } from "../Loader/Loader";
import type { FC } from "react";

type PropsType = {
  onRendered?: () => void;
};

const FetchRecommended: FC<PropsType> = ({ onRendered }) => {
  const recommendedQuery = useQuery({
    queryKey: ["movie", "random"],
    queryFn: randomMovie,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });

  switch (recommendedQuery.status) {
    case "success":
      return (
        <Recommended
          data={recommendedQuery.data}
          refetch={recommendedQuery.refetch}
          onRendered={onRendered}
        />
      );
    case "error":
      return (
        <div>
          <span>Произошла ошибка :(</span>
          <button onClick={() => recommendedQuery.refetch()}>Обновить</button>
        </div>
      );
    case "pending":
      return <Loader size={20} />;
  }
};

export default FetchRecommended;