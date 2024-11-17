import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useDeleteAddressMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      return api.customer.deleteAddress(id)
    },
    onSuccess: () => {
      toast.success("Address deleted successfully")
      queryClient.invalidateQueries({ queryKey: ["addresses"] })
    },
  })
}
