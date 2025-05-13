import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

// Step 1: Request account deletion (sends OTP to email)
export const useRequestDeleteAccount = () => {
  return useMutation({
    mutationFn: async () => {
      return api.auth.requestDeleteAccount()
    },
    onSuccess: () => {
      toast.success("A verification code has been sent to your email.")
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to request account deletion. Please try again."
      )
    },
  })
}

// Step 2: Verify the OTP
export const useVerifyDeleteAccountOtp = () => {
  return useMutation({
    mutationFn: async (otp: string) => {
      return api.auth.verifyDeleteAccountOtp(otp)
    },
    onSuccess: () => {
      toast.success("Verification code confirmed.")
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message ||
          "Invalid verification code. Please try again."
      )
    },
  })
}

// Step 3: Confirm account deletion with verified OTP
export const useConfirmDeleteAccount = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (otp: string) => {
      return api.auth.confirmDeleteAccount(otp)
    },
    onSuccess: () => {
      toast.success(
        "Your account has been deactivated successfully. You can recover it within 30 days by logging in."
      )
      queryClient.invalidateQueries({ queryKey: ["session"] })
      // Redirect to home page after successful deletion
      window.location.href = "/"
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete account. Please try again."
      )
    },
  })
}
