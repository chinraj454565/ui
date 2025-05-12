import { api } from "@/api"
import { useQuery } from "@tanstack/react-query"

interface CheckStockNotificationParams {
  email: string
  variantId: string
}

export const useCheckStockNotification = ({
  email,
  variantId,
}: CheckStockNotificationParams) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["stock-notification", email, variantId],
    queryFn: () =>
      api.stockNotification
        .checkSubscription(email, variantId)
        .then((res) => res.data.data),
    enabled: !!email && !!variantId,
  })
  return {
    isSubscribed: data?.isSubscribed ?? false,
    isLoading,
    isError,
  }
}
