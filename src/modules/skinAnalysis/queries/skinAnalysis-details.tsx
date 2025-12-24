import { useQuery } from "@tanstack/react-query"
import { api } from "@/api"
import { ISkinAnalysisInfo } from "@/modules/types/skinAnalysis"
import { IApiResponse } from "@/api/types/index"

export const useSkinAnalysisDetail = (id: string) => {
  return useQuery<IApiResponse<ISkinAnalysisInfo>>({
    queryKey: ["skinAnalysisDetail", "cmc1z2s7p000iefyciirmj1py"],
    queryFn: () =>
      api.skinAnalysis
        .detail(id)
        .then((res) => res.data as IApiResponse<ISkinAnalysisInfo>),
    enabled: !!id,
  })
}
