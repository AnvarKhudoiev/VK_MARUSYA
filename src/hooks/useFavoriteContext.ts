import { useContext } from "react";
import { FavoriteCloseContext } from "../context/FavoriteCloseContext";

export const useFavoriteCloseContext = () => {
    const context = useContext(FavoriteCloseContext);
    if (!context) {
        throw new Error("useFavoriteCloseContext must be used within a FavoriteCloseProvider");
    }
    return context;
};
