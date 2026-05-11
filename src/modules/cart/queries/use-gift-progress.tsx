export interface GiftMilestone {
  id: string;
  name: string;
  description: string;
  minCartValue: number;
  maxCartValue: number | null;
  isAchieved: boolean;
  giftProducts: Array<{
    id: string;
    title: string;
    thumbnail: string | null;
  }>;
}

export interface GiftProgressResponse {
  enabled: boolean;
  currentCartValue: number;
  milestones: GiftMilestone[];
  nextMilestone: GiftMilestone | null;
  amountToNextMilestone: number | null;
}

/**
 * @deprecated /progress endpoint no longer exists. Free-gift state now comes
 * from `cart.pendingGifts` and GIFT-typed lines in `cart.bags[].lines`.
 */
export const useGiftProgress = (_cartId: string | undefined) => {
  return {
    data: null as GiftProgressResponse | null,
    isLoading: false,
    isError: false,
  };
};
