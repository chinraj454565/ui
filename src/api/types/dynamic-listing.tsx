/**
 * Search Product Types
 * These types represent the product data structure returned from the product search API
 * Used specifically for displaying products in search results and dynamic product listings
 */

import { IProduct } from "@/modules/types/product";

interface ISearchBrand {
  id: string;
  name: string;
  handle: string;
  productCount: number;
}

interface ISearchAttribute {
  title: string;
  code: string;
  values: {
    value: string;
    productCount: number;
  }[];
}

export interface ISearchProductsBySlugResponse {
  listing?: {
    id: string;
    slug: string;
    title?: string | null;
    searchParams?: Record<string, any> | null;
    metadata?: Record<string, any> | null;
  };
  products: IProduct[];
  brands: ISearchBrand[];
  attributes: ISearchAttribute[];
  ratingsCounts: {
    [key: number]: number;
  };
}
