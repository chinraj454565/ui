"use client"

import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

interface UpdateProfileData {
  upiId?: string
}

export const useUpdateAffiliateProfile = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      const response = await api.affiliate.updateProfile(data)
      return response.data.data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["affiliate", "profile"] })
      queryClient.invalidateQueries({ queryKey: ["affiliate", "dashboard"] })
      toast.success("Your profile has been updated successfully.")
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to update profile")
    },
  })
}
