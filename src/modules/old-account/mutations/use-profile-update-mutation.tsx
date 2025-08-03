import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { ProfileFormSchema } from "../forms/profile/schema"

export const useProfileUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: ProfileFormSchema) => {
      const response = await api.customer.updateProfile(data)
      return response
    },
    onSuccess: () => {
      toast.success("Profile updated successfully")
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
