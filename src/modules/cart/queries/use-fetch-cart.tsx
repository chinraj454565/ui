import { api } from "@/api"
import { useSession } from "@/modules/auth/queries/use-session"
import { useLocalStorage } from "@mantine/hooks"
import { useQuery } from "@tanstack/react-query"

export const useFetchCart = (cartId?: string) => {
  const { isAuthenticated } = useSession()
  const [localStorageCartId, setLocalStorageCartId] = useLocalStorage<string>({
    key: "cart-id",
  })

  console.log("useFetchCart - Current localStorageCartId:", localStorageCartId)
  console.log("useFetchCart - isAuthenticated:", isAuthenticated)
  console.log("useFetchCart - cartId:", cartId)

  const query = useQuery({
    queryKey: ["cart", isAuthenticated, localStorageCartId, cartId],
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: true,
    queryFn: async () => {
      try {
        // If cartId is provided, use it first
        if (cartId) {
          console.log("Using provided cartId:", cartId)
          const response = await api.cart.one(cartId)
          console.log(
            "Cart fetched successfully with provided ID:",
            response.data?.data?.id
          )
          return response.data
        }

        if (!isAuthenticated) {
          console.log(
            "Guest user flow - using localStorageCartId:",
            localStorageCartId
          )
          if (!localStorageCartId) {
            console.log("No cart ID in localStorage for guest user")
            return null
          }
          console.log(
            "Fetching cart for guest user with ID:",
            localStorageCartId
          )
          const response = await api.cart.one(localStorageCartId)
          console.log(
            "Guest user cart fetched successfully:",
            response.data?.data?.id
          )
          return response.data
        }

        // For authenticated users
        try {
          console.log("Authenticated user - fetching cart with /me endpoint")
          // Try to get the user's cart
          const response = await api.cart.mine()
          console.log(
            "Authenticated user cart fetched successfully:",
            response.data?.data?.id
          )

          // If we have a localStorageCartId, sync it with the user's cart
          if (localStorageCartId && localStorageCartId !== "undefined") {
            console.log(
              "Syncing localStorage cart with user cart:",
              localStorageCartId
            )
            try {
              const syncedCart = await api.cart.syncCartWithLocalStorage(
                localStorageCartId
              )
              console.log(
                "Cart synced successfully:",
                syncedCart.data?.data?.id
              )
              setLocalStorageCartId("") // Clear localStorage after successful sync
              return syncedCart.data
            } catch (syncError) {
              console.error("Failed to sync cart:", syncError)
              // If sync fails, still return the user's cart
              return response.data
            }
          }

          return response.data
        } catch (cartError) {
          console.error("Error fetching cart:", cartError)
          // If the user's cart can't be fetched, try to create a new one
          if (localStorageCartId && localStorageCartId !== "undefined") {
            console.log(
              "Attempting to recover with localStorage cart:",
              localStorageCartId
            )
            try {
              // Try to sync with localStorage cart which will create a new cart if needed
              const syncedCart = await api.cart.syncCartWithLocalStorage(
                localStorageCartId
              )
              console.log(
                "Recovery successful with synced cart:",
                syncedCart.data?.data?.id
              )
              setLocalStorageCartId("") // Clear localStorage after successful sync
              return syncedCart.data
            } catch (syncError) {
              console.error("Failed to sync cart during recovery:", syncError)
            }
          }

          // If all else fails, return null
          console.log("All cart recovery attempts failed, returning null")
          return null
        }
      } catch (error) {
        console.error("Cart fetch error:", error)
        // If cart not found, clear localStorage if it's invalid
        if (localStorageCartId) {
          console.log(
            "Clearing invalid cart ID from localStorage:",
            localStorageCartId
          )
          setLocalStorageCartId("")
        }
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
