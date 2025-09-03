import {type Dispatch, type FC, type SetStateAction } from "react";
import { FavoriteCloseContext } from "../context/FavoriteCloseContext";

type FavoriteCloseProviderPropsType = {
  children: React.ReactNode;
  onOpen: () => void;
  isFinder: boolean,
  setIsFinder:  Dispatch<SetStateAction<boolean>>
};

export const FavoriteCloseProvider: FC<FavoriteCloseProviderPropsType> = ({ children,  onOpen, isFinder, setIsFinder }) => (
  <FavoriteCloseContext.Provider value={{ onOpen, isFinder, setIsFinder }}>
    {children}
  </FavoriteCloseContext.Provider>
);