"use client"

import { api } from "@/api"
import { CreateAffiliateLinkDto } from "@/modules/types/affiliate"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useCreateAffiliateLink = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateAffiliateLinkDto) => {
      const response = await api.affiliate.createLink(data)
      return response.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "links"] })
      queryClient.invalidateQueries({ queryKey: ["affiliate", "dashboard"] })
      toast.success("Your affiliate link has been created successfully.")
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to create affiliate link")
    },
  })
}
