import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { ProfileFormSchema } from "../forms/profile/schema"

export const useProfileUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: ProfileFormSchema) => {
      const response = await api.customer.updateProfile(data)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
