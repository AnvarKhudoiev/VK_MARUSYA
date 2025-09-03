import { useQuery } from "@tanstack/react-query";
import { profileUser, type UseAuthUser, type User } from "../api/User";
import { queryClient } from "../api/queryClient";

type UseAuthResult = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isError: boolean;
};

export function useAuth(): UseAuthResult {
    const {data, isError, isLoading} = useQuery<UseAuthUser>({
        queryKey: ['profile'],
        queryFn: () => profileUser(),
        retry: false,
        staleTime: 300 * 1000
    }, queryClient)

    
    return {
    user: data ?? null, 
    isAuthenticated: Boolean(data), 
    isLoading, 
    isError, 
  };
}
