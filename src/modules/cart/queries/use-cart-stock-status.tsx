/**
 * @deprecated The new /store/cart API surfaces stock issues via
 * INSUFFICIENT_INVENTORY on the failing mutation instead. This hook is
 * kept as a no-op shim so legacy callers compile.
 *
 * Callers (`OrderButton`) read `data?.status` to decide between rendering
 * "Place your order" and "Some items are Sold out", so the shim returns
 * `{ status: true }` directly — the prior version over-nested the value
 * and the button incorrectly fell through to the sold-out label.
 */
export const useCartStockStatus = (_args: { cartId?: string } = {}) => {
  return {
    data: { status: true } as { status: boolean },
    isLoading: false,
    isError: false,
  };
};
