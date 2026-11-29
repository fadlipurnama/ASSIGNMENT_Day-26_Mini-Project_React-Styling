import { useQuery } from "@tanstack/react-query";
import { fetchCurrentProfile } from "@/services/auth-service";

export const CURRENT_PROFILE_QUERY_KEY = ["auth", "profile"];

export function useCurrentProfile() {
  return useQuery({
    queryKey: CURRENT_PROFILE_QUERY_KEY,
    queryFn: fetchCurrentProfile,
    retry: false,
    staleTime: 60_000,
  });
}
