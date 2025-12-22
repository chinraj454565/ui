import { api } from "@/api"
import { IApiError } from "@/api/types/index"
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
    onSuccess: (response) => {
      // Only invalidate the session query to log the user out
      queryClient.invalidateQueries({ queryKey: ["session"] })

      // Return the response data for further processing
      // (we'll show a modal instead of redirecting)
      return response.data?.data as any
    },
    onError: (error: IApiError) => {
      toast.error(
        error.response?.data?.message ||
          "Failed to delete account. Please try again."
      )
    },
  })
}
