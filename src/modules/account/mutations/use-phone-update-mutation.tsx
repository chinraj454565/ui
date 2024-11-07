import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { EmailFormSchema } from "../forms/email/schema"
import { PhoneFormSchema } from "../forms/phone/schema"

export const usePhoneUpdateMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: PhoneFormSchema) => {
      const response = await api.customer.updatePhone(data)
      return response
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
  })
}
