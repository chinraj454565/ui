import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { EmailFormSchema } from "../forms/email/schema"

export const useEmailUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: EmailFormSchema) => {
      const response = await api.customer.updateEmail(data)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
