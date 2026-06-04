import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";
import { OrderResponse } from "@/modules/types/order";

/**
 * Mirrors the admin "Require Verified Purchase" review setting.
 *
 * The storefront API does not expose that setting (or a purchase-eligibility
 * endpoint), so this flag is the single front-end source of truth. Flip it to
 * `false` to let anyone review (admin toggle OFF), or replace it with a
 * backend-exposed setting / `canReview` endpoint when one becomes available.
 */
export const REQUIRE_VERIFIED_PURCHASE = true;

const ownsProduct = (orders: OrderResponse[], productId: string) =>
  orders.some(
    (order) =>
      // Re-check status client-side in case the server ignores the filter.
      order.status === "confirmed" &&
      order.vendorBreakdowns?.some((vendor) =>
        vendor.lines?.some((line) => line.productId === productId),
      ),
  );

/**
 * Returns whether the signed-in customer has a confirmed (paid) order that
 * contains `productId` — the storefront approximation of the server's
 * verified-purchase rule. The server remains the final authority on submit.
 */
export const useHasPurchasedProduct = (
  productId: string | undefined,
  customerId: string | undefined,
) => {
  const enabled = REQUIRE_VERIFIED_PURCHASE && !!productId && !!customerId;

  const { data, isLoading, isError } = useQuery({
    queryKey: ["has-purchased-product", productId, customerId],
    // Only confirmed (paid) orders count toward a verified purchase.
    queryFn: () => api.order.list({ status: "confirmed", limit: 100 }),
    enabled,
  });

  if (!REQUIRE_VERIFIED_PURCHASE) {
    return { hasPurchased: true, isChecking: false };
  }

  const orders = data?.data?.data ?? [];

  return {
    // Fail open on a fetch error: defer to the server's own enforcement rather
    // than hard-blocking a customer who may actually be eligible.
    hasPurchased: isError ? true : ownsProduct(orders, productId ?? ""),
    isChecking: enabled && isLoading,
  };
};
