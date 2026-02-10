"use client"

import { api } from "@/api"
import { CreateAffiliateRequestDto } from "@/modules/types/affiliate"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useSubmitAffiliateRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateAffiliateRequestDto) => {
      const response = await api.affiliate.submitRequest(data)
      return response.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "request"] })
      toast.success("Your affiliate request has been submitted successfully. We'll review it shortly.")
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to submit affiliate request")
    },
  })
}
