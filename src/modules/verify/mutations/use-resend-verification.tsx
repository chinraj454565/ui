import { authClient } from "@/lib/auth-client"
import { useSession } from "@/modules/auth/queries/use-session"
import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

export const useResendVerification = () => {
  const { customer } = useSession()
  return useMutation({
    mutationFn: async () => {
      const { error } = await authClient.sendVerificationEmail({
        email: customer?.email ?? "",
        callbackURL: `${BASE_URL}/verify-email`,
      })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("Verification email sent")
    },
    onError: (error: { message?: string }) => {
      toast.error(error?.message ?? "Failed to send verification email.")
    },
  })
}
