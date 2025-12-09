export interface CartProgressProduct {
  id: string;
  title: string;
  thumbnail: string;
}

export interface CartProgressTier {
  threshold: number;
  products: CartProgressProduct[];
  achieved: boolean;
}

export interface CartProgressNextTier extends CartProgressTier {
  amountAway: number;
}

export interface CartProgressGiftData {
  currentTier: CartProgressTier;
  nextTier?: CartProgressNextTier;
  allTiers: CartProgressTier[];
}

export interface CartProgressShippingData {
  threshold: number;
  currentAmount: number;
  amountAway: number;
  percentage: number;
  isFree: boolean;
}

export interface CartProgressData {
  giftProgress?: CartProgressGiftData;
  shippingProgress: CartProgressShippingData;
}