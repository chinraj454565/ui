"use client"

import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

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
      toast.success("Your affiliate link has been deleted.")
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to delete affiliate link")
    },
  })
}
