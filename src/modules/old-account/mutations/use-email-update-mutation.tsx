import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import { EmailFormSchema } from "../forms/email/schema"

export const useEmailUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: EmailFormSchema) => {
      const response = await api.customer.updateEmail(data)
      return response
    },
    onSuccess: () => {
      toast.success("Email updated successfully")
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
