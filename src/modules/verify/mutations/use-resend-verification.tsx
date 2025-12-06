import { api } from "@/api"
import { IApiError } from "@/api/types/index"
import { useSession } from "@/modules/auth/queries/use-session"
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useResendVerification = () => {
  const { customer } = useSession()
  return useMutation({
    mutationFn: () => api.auth.resendVerificationEmail(customer?.email ?? ""),
    onSuccess: () => {
      toast.success("Verification email sent")
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message)
    },
  })
}
