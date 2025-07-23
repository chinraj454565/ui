import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

export const useMakePaymentOrderMutation = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (orderId: string) => {
      return api.order.makePayment(orderId)
    },
    onSuccess: () => {
      toast.success("Payment initiated successfully")
      queryClient.invalidateQueries({ queryKey: ["orders"] })
    },
    onError: () => {
      toast.error("Failed to initiate payment")
    },
  })
}
