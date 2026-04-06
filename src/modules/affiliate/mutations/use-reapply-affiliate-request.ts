"use client"

import { api } from "@/api"
import { CreateAffiliateRequestDto } from "@/modules/types/affiliate"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useReapplyAffiliateRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateAffiliateRequestDto) => {
      const response = await api.affiliate.reapplyRequest(data)
      return response.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "request"] })
      toast.success("Your affiliate request has been resubmitted successfully. We'll review it shortly.")
    },
    onError: (error: { response?: { data?: { message?: string } } }) => {
      toast.error(error?.response?.data?.message || "Failed to resubmit affiliate request")
    },
  })
}
