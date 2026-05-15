import { authClient } from "@/lib/auth-client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useVerifyEmail = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (data: { email: string; token: string }) => {
      const { error } = await authClient.verifyEmail({ query: { token: data.token } })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Your email has been verified successfully.")
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message ?? "Failed to verify email.")
    },
  })
}
