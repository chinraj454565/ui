import { api } from "@/api";
import { useSession } from "@/modules/auth/queries/use-session";
import { useLocalStorage } from "@mantine/hooks";
import { useQuery } from "@tanstack/react-query";

const GUEST_CART_TOKEN_KEY = "guest-cart-token";

export const useFetchCart = () => {
  const { isAuthenticated } = useSession();
  const [localStorageCartId, setLocalStorageCartId] = useLocalStorage<string>({
    key: GUEST_CART_TOKEN_KEY,
  });

  const query = useQuery({
    queryKey: ["cart", isAuthenticated],
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 1000 * 60 * 5,
    refetchIntervalInBackground: true,
    queryFn: async () => {
      try {
        if (
          isAuthenticated &&
          localStorageCartId &&
          localStorageCartId !== "undefined"
        ) {
          try {
            const synced = await api.cart.syncCartWithLocalStorage(
              localStorageCartId,
            );
            setLocalStorageCartId("");
            return synced.data;
          } catch (syncError) {
            console.error("Cart sync failed:", syncError);
          }
        }

        const response = await api.cart.mine();
        return response.data;
      } catch (error) {
        console.error("Cart fetch error:", error);
        return null;
      }
    },
  });

  return {
    ...query,
    localStorageCartId,
    setLocalStorageCartId,
  };
};
