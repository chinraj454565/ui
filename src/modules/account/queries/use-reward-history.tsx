import { api } from "@/api";
import { IApiParams } from "@/api/types";
import { useSession } from "@/modules/auth/queries/use-session";
import { useQuery } from "@tanstack/react-query";

export const useRewardHistory = (params: IApiParams = {}) => {
  const { isAuthenticated } = useSession();

  return useQuery({
    queryKey: ["rewardHistory", params],
    queryFn: () => api.storeReward.history(params),
    enabled: isAuthenticated,
  });
};

export default useRewardHistory;
