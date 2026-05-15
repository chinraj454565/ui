import { authClient } from "@/lib/auth-client"
import { useMutation } from "@tanstack/react-query"
import { ResetPasswordSchema } from "../reset-password/form/schema"

export const useResetPassword = () => {
  return useMutation({
    mutationFn: async (data: ResetPasswordSchema) => {
      const { error } = await authClient.resetPassword({
        newPassword: data.password,
        token: data.token,
      })
      if (error) throw error
    },
  })
}
