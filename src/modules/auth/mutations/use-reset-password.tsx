import { api } from "@/api"
import { useMutation } from "@tanstack/react-query"
import { ResetPasswordSchema } from "../reset-password/form/schema"

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (data: ResetPasswordSchema) => {
      const response = await api.auth.resetPassword(data)
      return response
    },
  })
}
