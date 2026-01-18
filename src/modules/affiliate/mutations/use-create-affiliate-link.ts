"use client"

import { api } from "@/api"
import { CreateAffiliateLinkDto } from "@/modules/types/affiliate"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { notifications } from "@mantine/notifications"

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
      notifications.show({
        title: "Link Created",
        message: "Your affiliate link has been created successfully.",
        color: "green",
      })
    },
    onError: (error: any) => {
      notifications.show({
        title: "Failed",
        message: error?.response?.data?.message || "Failed to create affiliate link",
        color: "red",
      })
    },
  })
}
