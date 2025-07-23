import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { PasswordUpdateSchema } from "../forms/password/schema"

export const usePasswordUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: PasswordUpdateSchema) => {
      const response = await api.customer.updatePassword(data)
      return response
    },
    onSuccess: () => {
      toast.success("Password updated successfully")
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
