import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";

export const useSession = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["session"],
    queryFn: () => api.auth.session(),
    retry: (failureCount, error) => {
      // Only retry once on 401 errors (token might have been refreshed by interceptor)
      if (error instanceof AxiosError && error.response?.status === 401) {
        return failureCount < 1;
      }
      // Don't retry on other errors
      return false;
    },
    retryDelay: 500, // Wait 500ms before retrying to give interceptor time to refresh
  });

  return {
    customer: data?.data?.data?.customer,
    isAuthenticated: !!data?.data?.data?.customer,
    isLoading,
  };
};
