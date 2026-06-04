import { IBrand } from "@/modules/types/brand";
import { IProduct } from "@/modules/types/product";
import { ISearchProductsParams } from "@/modules/types/search";
import { af } from "../fetcher";
import { IApiResponse } from "../types";
import { CrudClient } from "./templates/CrudClient";

export interface ISearchProductsResponse {
  products: IProduct[];
  brands: {
    id: string;
    name: string;
    handle: string;
    productCount: number;
  }[];
  ingredients: {
    id: string;
    name: string;
    slug: string;
    productCount: number;
  }[];
  ratingsCounts: {
    [key: number]: number;
  };
  attributes: {
    title: string;
    code: string;
    values: {
      value: string;
      productCount: number;
    }[];
  }[];
}

export class ProductClient extends CrudClient<IProduct> {
  constructor() {
    super("store/product");
  }
  // for the review submission
  async one(slug: string) {
    const q = decodeURIComponent(slug).replace(/-/g, " ").trim();

    const response = await af.get<IApiResponse<ISearchProductsResponse>>(
      "/store/product-search",
      {
        params: {
          q,
          limit: 20,
        },
      },
    );

    const products = response.data.data?.products ?? [];

    const match =
      products.find((product: any) => product.slug === slug) ??
      products.find(
        (product: any) => product.slug?.toLowerCase() === slug.toLowerCase(),
      );

    if (!match) {
      return {
        ...response,
        data: {
          ...response.data,
          data: null as any,
        },
      };
    }

    response.data.data = {
      ...(match as any),
      handle: (match as any).slug ?? (match as any).handle,
      brand: (match as any).brand
        ? {
            ...(match as any).brand,
            handle: (match as any).brand.slug ?? (match as any).brand.handle,
          }
        : null,
    } as any;

    return response as any;
  }

  getBrand(handle: string) {
    return this.get<IBrand>(`/${handle}/brand`);
  }

  async search(params: ISearchProductsParams) {
    const response = await af.get<IApiResponse<ISearchProductsResponse>>(
      "/store/product-search",
      { params },
    );

    // Adapter: the new search API uses `slug` and a top-level `metadata`
    // pagination block. The UI still reads `.handle` and `.meta` in a lot of
    // places, so we alias here at the boundary instead of touching every
    // component.
    const body = response.data as any;
    if (body) {
      if (body.metadata && !body.meta) {
        body.meta = body.metadata;
      }
      const d = body.data;
      if (d) {
        if (Array.isArray(d.brands)) {
          d.brands = d.brands.map((b: any) => ({
            ...b,
            handle: b.slug ?? b.handle,
          }));
        }
        if (Array.isArray(d.products)) {
          d.products = d.products.map((p: any) => ({
            ...p,
            handle: p.slug ?? p.handle,
            brand: p.brand
              ? { ...p.brand, handle: p.brand.slug ?? p.brand.handle }
              : null,
            variants: Array.isArray(p.variants)
              ? p.variants.map((v: any) => ({
                  ...v,
                  images: Array.isArray(v.images)
                    ? v.images.map((img: any) =>
                        typeof img === "string" ? { image: img } : img,
                      )
                    : v.images,
                }))
              : p.variants,
          }));
        }
        // Fields the new API omits but legacy UI still references.
        if (!d.ingredients) d.ingredients = [];
        if (!d.ratingsCounts) d.ratingsCounts = {};
      }
    }

    return response;
  }

  async getSimilarProducts(id: string, limit: number) {
    const response = await af.get<IApiResponse<IProduct[]>>(
      `/store/product/${id}/similar`,
      {
        params: { limit },
      },
    );
    return response;
  }

  async getFrequentlyBoughtTogether(
    id: string,
    page: number = 1,
    limit: number = 10,
  ) {
    return this.get<IProduct[]>(`/${id}/frequently-bought`, {
      params: { page, limit },
    });
  }
}
