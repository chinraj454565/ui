/**
 * @deprecated The /progress endpoint no longer exists. Compute cart progress
 * client-side from cart.cartTotals.subtotal and store-settings thresholds.
 */
export const useCartProgress = (_cartId?: string) => {
  return {
    data: undefined,
    isLoading: false,
    isError: false,
  };
};
