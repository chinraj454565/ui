import { api } from '@/api';
import { useQuery } from '@tanstack/react-query';
import { CartProgressData } from '../types/progress';

export const useCartProgress = (cartId?: string) => {
  return useQuery({
    queryKey: ['cart-progress', cartId],
    queryFn: async () => {
      if (!cartId) return undefined;
      const response = await api.cart.getProgress(cartId);
      return response.data?.data || undefined;
    },
    enabled: !!cartId,
    refetchOnMount: true,
    refetchOnWindowFocus: true,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};