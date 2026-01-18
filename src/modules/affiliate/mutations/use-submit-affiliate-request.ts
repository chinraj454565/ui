"use client"

import { api } from "@/api"
import { CreateAffiliateRequestDto } from "@/modules/types/affiliate"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { notifications } from "@mantine/notifications"

export const useSubmitAffiliateRequest = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateAffiliateRequestDto) => {
      const response = await api.affiliate.submitRequest(data)
      return response.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "request"] })
      notifications.show({
        title: "Request Submitted",
        message: "Your affiliate request has been submitted successfully. We'll review it shortly.",
        color: "green",
      })
    },
    onError: (error: any) => {
      notifications.show({
        title: "Request Failed",
        message: error?.response?.data?.message || "Failed to submit affiliate request",
        color: "red",
      })
    },
  })
}
