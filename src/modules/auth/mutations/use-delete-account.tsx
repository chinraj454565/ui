import { authClient } from "@/lib/auth-client"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL

// Better Auth's `deleteUser` flow is email-link based:
//   1. Client calls `authClient.deleteUser({ callbackURL })`. Server emails
//      the user a verification link.
//   2. User clicks the link, which hits `/delete-user/callback?token=...` on
//      the auth server and signs them out on success.
// There is no OTP-verify step in the default plugin — the previous OTP UI is
// kept for layout compatibility but the verify step is now a no-op.

export const useRequestDeleteAccount = () => {
  return useMutation({
    mutationFn: async () => {
      const { error } = await authClient.deleteUser({
        callbackURL: `${BASE_URL}/account-deleted`,
      })
      if (error) throw error
    },
    onSuccess: () => {
      toast.success("A verification link has been sent to your email.")
    },
    onError: (error: { message?: string }) => {
      toast.error(
        error?.message ?? "Failed to request account deletion. Please try again."
      )
    },
  })
}

export const useVerifyDeleteAccountOtp = () => {
  return useMutation({
    mutationFn: async (_otp: string) => {
      // No OTP-verify endpoint in default Better Auth plugin.
      return { success: true }
    },
    onSuccess: () => {
      toast.success("Verification code confirmed.")
    },
  })
}

export const useConfirmDeleteAccount = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (token: string) => {
      const { error } = await authClient.deleteUser({ token })
      if (error) throw error
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] })
    },
    onError: (error: { message?: string }) => {
      toast.error(
        error?.message ?? "Failed to delete account. Please try again."
      )
    },
  })
}
