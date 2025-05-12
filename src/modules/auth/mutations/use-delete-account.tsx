import { api } from "@/api"
import { IApiError } from "@/api/types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useDeleteAccount = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async () => {
      return api.auth.deleteAccount()
    },
    onSuccess: () => {
      toast.success("Your account has been deactivated successfully.")
      queryClient.invalidateQueries({ queryKey: ["session"] })
      // Redirect to home page after successful deletion
      window.location.href = "/"
    },
    onError: (error: IApiError) => {
      toast.error(error.response?.data?.message || "Failed to delete account. Please try again.")
    },
  })
}
