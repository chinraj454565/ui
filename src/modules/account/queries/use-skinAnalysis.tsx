import { api } from "@/api";
import { IApiParams } from "@/api/types/index";
import { useQuery } from "@tanstack/react-query";

export const useSkinAnalysis = ({}) => {
  return useQuery({
    queryKey: ["rewardTransactions"],
    queryFn: () => api.skinAnalysis.getAll(),
  });
};

export default useSkinAnalysis;
