import { api } from "@/api";
import { useQuery } from "@tanstack/react-query";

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

export const useGiftProgress = (
  cartId: string | undefined,
  cartSubtotal?: number,
) => {
  return useQuery({
    queryKey: ["gift-progress", cartId, cartSubtotal, "cart"],
    queryFn: async () => {
      if (!cartId) return null;
      const response = await api.cart.getGiftProgress(cartId);
      return response.data?.data as GiftProgressResponse | null;
    },
    enabled: !!cartId,
    staleTime: 5000, // 5 seconds - shorter stale time for more responsive updates
    retry: false,
  });
};
