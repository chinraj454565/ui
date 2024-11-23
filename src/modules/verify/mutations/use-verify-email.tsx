import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useVerifyEmail = () => {
  return useMutation({
    mutationFn: (data: { email: string; token: string }) =>
      api.auth.verifyEmail(data.email, data.token),
    onSuccess: () => {
      toast.success("Your email has been verified successfully.")
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message)
    },
  })
}
