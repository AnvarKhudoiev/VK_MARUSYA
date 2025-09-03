import { createContext, type Dispatch, type SetStateAction } from "react";

export type FavoriteCloseContextPropsType = {
    onOpen: () => void;
    isFinder: boolean,
    setIsFinder:  Dispatch<SetStateAction<boolean>>
};

export const FavoriteCloseContext = createContext<FavoriteCloseContextPropsType | null>(null);