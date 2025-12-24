import { api } from "@/api"
import { IApiError } from "@/api/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useVerifyEmail = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: { email: string; token: string }) =>
      api.auth.verifyEmail(data.email, data.token),
    onSuccess: () => {
      toast.success("Your email has been verified successfully.")
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message)
    },
  })
}
