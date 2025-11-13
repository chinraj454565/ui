import { ISearchProductsBySlugResponse } from "../types/dynamic-listing";
import { BaseClient } from "./templates/BaseClient";

export interface IDynamicLink {
  id: string;
  image: string;
  url: string;
  order: number;
  text?: string;
  metadata?: Record<string, any>;
}

export interface IDynamicProductListing {
  id: string;
}

export class DynamicProductListingClient extends BaseClient {
  constructor() {
    super("store/dynamic-product-listing");
  }

  async findBySlug(slug: string) {
    return this.get<ISearchProductsBySlugResponse>(`/${slug}/products`);
  }
}
