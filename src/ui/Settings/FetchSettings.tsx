import { useQuery } from "@tanstack/react-query";
import { profileUser } from "../../api/User";
import { Settings } from "./Settings";
import type { FC } from "react";
import { Loader } from "../Loader";

type FetchSettingsProps = {
    mutate: () => void;
};

const FetchSettings: FC<FetchSettingsProps> = ({ mutate }) => {
  const querySettings = useQuery({
    queryKey: ["profile"],
    queryFn: () => profileUser(),
    retry: false, 
  });

  switch (querySettings.status) {
    case "error":
          return (
        <div>
          <span>Произошла ошибка :(</span>
          <button onClick={() => querySettings.refetch}>Обновить</button>
        </div>
      );
      
    case "success":
        return (
        <Settings
          data={querySettings.data}
          mutate={mutate}
          isPending={querySettings.isPending}
        />
      );
    case "pending":
        <Loader size={20}/>
  }
};


export default FetchSettings;