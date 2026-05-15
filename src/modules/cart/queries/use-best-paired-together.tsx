/**
 * @deprecated /best-paired no longer exists on the cart API. Move to a
 * recommendations client when that API ships.
 */
export const useBestPairedTogether = (
  _cartId: string | null,
  _page: number = 1,
  _limit: number = 10,
) => {
  return {
    data: { data: { data: { items: [] } } } as any,
    isLoading: false,
    isError: false,
  };
};

export default useBestPairedTogether;
