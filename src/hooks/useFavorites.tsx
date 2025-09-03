import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "../api/Favorite"

export const  useFavorites = () => {
    return useQuery({
        queryKey: ['favorites'],
        queryFn: getFavorites,
        retry: false
    })
}