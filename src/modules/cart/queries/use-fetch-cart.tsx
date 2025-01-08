import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useLocalStorage } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"

export const useFetchCart = () => {
  const { isAuthenticated } = useSession()
  const [localStorageCartId, setLocalStorageCartId] = useLocalStorage<string>({
    key: "cart-id",
  })

  const query = useQuery({
    queryKey: ["cart", isAuthenticated, localStorageCartId],
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: true,
    queryFn: async () => {
      try {
        if (!isAuthenticated) {
          const response = await api.cart.one(localStorageCartId!)
          return response.data
        }
        const response = await api.cart.mine()
        if (localStorageCartId) {
          const syncedCart = await api.cart.syncCartWithLocalStorage(
            localStorageCartId
          )
          return syncedCart.data
        }
        return response.data
      } catch (error) {
        // If cart not found, clear localStorage

        return null
      }
    },
  })

  return {
    ...query,
    localStorageCartId,
    setLocalStorageCartId,
  }
}
