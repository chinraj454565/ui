import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useLocalStorage } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"

export const useFetchCart = () => {
  const { isAuthenticated } = useSession()
  const [localStorageCartId, setLocalStorageCartId] = useLocalStorage<
    string | undefined
  >({
    key: "cart-id",
    defaultValue: undefined,
  })

  const query = useQuery({
    queryKey: ["cart", isAuthenticated, localStorageCartId],
    queryFn: async () => {
      if (!isAuthenticated && !localStorageCartId) {
        return null
      }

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
        setLocalStorageCartId(undefined)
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
