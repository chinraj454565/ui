export interface IFrequentlyBoughtTogetherProduct {
  id: string;
  slug: string;
  title: string;
  thumbnail: string | null;
  priceStart: number | null;
  priceEnd: number | null;
  inStock: boolean;
  hasActiveSpecial: boolean;
}

export interface IFrequentlyBoughtTogetherResponse {
  products: IFrequentlyBoughtTogetherProduct[];
}

export interface ICartFbtRequest {
  productIds: string[];
  limit?: number;
}
