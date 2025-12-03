import { IBanner } from "./banner";

export interface IIngredient {
  id: string;
  title: string;
  slug: string;
  description?: string;
  productCount?: number;
  createdAt: string;
  updatedAt: string;
  banners?: IBanner[];
}
