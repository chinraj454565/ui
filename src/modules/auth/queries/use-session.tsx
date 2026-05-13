import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";

export const useSession = () => {
  const sessionQuery = useQuery({
    queryKey: ["session"],
    queryFn: async () => {
      const response = await api.auth.session();
      return response.data; // Better Auth returns { user, session } directly
    },
    retry: (failureCount, error) => {
      if (error instanceof AxiosError && error.response?.status === 401) {
        return failureCount < 1;
      }
      return false;
    },
    retryDelay: 500,
  });

  const user = sessionQuery.data?.user;
  const isAuthenticated = !!user;

  // Better Auth's default user has only { id, name, email, emailVerified,
  // image, createdAt, updatedAt }. Fetch the full customer profile from the
  // app API so downstream code can read customer.firstName / phone /
  // rewardAccount / addresses etc.
  const customerQuery = useQuery({
    queryKey: ["customer", "me"],
    queryFn: async () => {
      const response = await api.customer.getCurrentCustomer();
      return response.data?.data; // unwrap IApiResponse
    },
    enabled: isAuthenticated,
  });

  const profile = customerQuery.data;

  // Merge: profile wins (richer fields); fall back to Better Auth user;
  // best-effort split of `name` if profile doesn't supply firstName/lastName.
  const customer = user
    ? ({
        ...user,
        ...(profile ?? {}),
        firstName:
          profile?.firstName ??
          (user as any).firstName ??
          user.name?.split(" ")?.[0] ??
          "",
        lastName:
          profile?.lastName ??
          (user as any).lastName ??
          user.name?.split(" ")?.slice(1).join(" ") ??
          "",
      } as any)
    : undefined;

  return {
    customer,
    isAuthenticated,
    isLoading: sessionQuery.isLoading || customerQuery.isLoading,
  };
};
