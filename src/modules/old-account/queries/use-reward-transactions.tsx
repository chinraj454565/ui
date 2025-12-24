import { api } from "@/api"
import { IApiParams } from "@/api/types/index"
import { useQuery } from "@tanstack/react-query"

export const useRewardTransactions = (params: IApiParams = {}) => {
  return useQuery({
    queryKey: ["rewardTransactions", params],
    queryFn: () => api.customer.rewardTransactions(params),
  })
}

export default useRewardTransactions
