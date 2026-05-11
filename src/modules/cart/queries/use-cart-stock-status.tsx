/**
 * @deprecated The new /store/cart API surfaces stock issues via INSUFFICIENT_INVENTORY
 * on the failing mutation instead. This hook is kept as a no-op shim so legacy
 * callers compile.
 */
export const useCartStockStatus = (_args: { cartId?: string } = {}) => {
  return {
    data: { data: { data: { status: { status: true } } } } as any,
    isLoading: false,
    isError: false,
  };
};
