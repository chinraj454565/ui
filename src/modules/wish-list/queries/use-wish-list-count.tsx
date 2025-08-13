import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useQuery } from "@tanstack/react-query";

export const useWishListsCount = () => {
  const { isAuthenticated } = useSession();
  return useQuery({
    queryKey: ["wish-lists", "count"],
    enabled: isAuthenticated,
    queryFn: async () => api.wishList.count(),
  });
};
