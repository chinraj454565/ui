import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { useCart } from "../providers/CartProvider";

export const useCartFbt = (limit = 4) => {
  const { cart } = useCart();

  const productIds = Array.from(
    new Set(
      cart.bags
        .flatMap((bag) => bag.lines)
        .filter((line) => line.type === "PRODUCT")
        .map((line) => line.productId)
        .filter(Boolean),
    ),
  );

  return useQuery({
    queryKey: ["cart-fbt", productIds, limit],
    queryFn: () =>
      api.cart.getCartFrequentlyBoughtTogether({
        productIds,
        limit,
      }),
    enabled: productIds.length > 0,
  });
};
