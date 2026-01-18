"use client"

import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { notifications } from "@mantine/notifications"

export const useDeleteAffiliateLink = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const response = await api.affiliate.deleteLink(id)
      return response.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "links"] })
      queryClient.invalidateQueries({ queryKey: ["affiliate", "dashboard"] })
      notifications.show({
        title: "Link Deleted",
        message: "Your affiliate link has been deleted.",
        color: "green",
      })
    },
    onError: (error: any) => {
      notifications.show({
        title: "Failed",
        message: error?.response?.data?.message || "Failed to delete affiliate link",
        color: "red",
      })
    },
  })
}
