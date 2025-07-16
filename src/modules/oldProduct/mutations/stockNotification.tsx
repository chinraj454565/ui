import { api } from "@/api"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

interface SubscribePayload {
  email: string
  variantId: string
}

export const useSubscribeToStockNotification = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: SubscribePayload) => {
      return api.stockNotification.subscribeToNotification(payload)
    },

    onSuccess: (res, variables) => {
      if (res?.data?.success) {
        toast.success("You will be notified when the product is back in stock")

        queryClient.invalidateQueries({
          queryKey: [
            "stock-notification",
            variables.email,
            variables.variantId,
          ],
        })
      } else {
        toast.info(res?.data?.message || "Subscription request processed")
      }
    },

    onError: (error, variables) => {
      toast.error("Failed to subscribe to stock notification")
    },
  })
}
