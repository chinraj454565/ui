import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useQuery } from "@tanstack/react-query";

export const useRewardBalance = () => {
  const { isAuthenticated } = useSession();

  return useQuery({
    queryKey: ["rewardBalance"],
    queryFn: () => api.storeReward.balance(),
    enabled: isAuthenticated,
  });
};
