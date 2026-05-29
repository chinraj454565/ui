import { IBrand } from "@/modules/types/brand";
import { IProduct } from "@/modules/types/product";
import { ISearchProductsParams } from "@/modules/types/search";
import { af } from "../fetcher";
import { IApiResponse } from "../types";
import { CrudClient } from "./templates/CrudClient";

import {
  IFrequentlyBoughtTogetherProduct,
  IFrequentlyBoughtTogetherResponse,
} from "@/modules/types/frequently-bought-together";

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

//frequently bought
const toRupees = (paise: number | null | undefined) =>
  Math.floor((paise ?? 0) / 100);

const mapFbtProductToProduct = (
  product: IFrequentlyBoughtTogetherProduct,
): IProduct =>
  ({
    id: product.id,
    title: product.title,
    subtitle: null,
    description: null,
    images: product.thumbnail ? [product.thumbnail] : [],
    thumbnail: product.thumbnail,

    handle: product.slug,
    slug: product.slug,

    breadCrumbs: [],
    weight: null,
    height: null,
    width: null,
    length: null,
    hs_code: null,
    origin_country: null,
    mid_code: null,
    material: null,
    metadata: null,
    createdAt: "",
    updatedAt: "",
    status: "ACTIVE",
    userId: null,

    productImages: product.thumbnail
      ? [
          {
            id: `${product.id}-thumbnail`,
            productId: product.id,
            order: 0,
            createdAt: "",
            updatedAt: "",
            createdById: null,
            image: product.thumbnail,
          },
        ]
      : [],

    productCategories: [],
    productCollections: [],
    productValuesForAttribute: [],

    variants: [
      {
        id: "",
        productId: product.id,
        title: product.title,
        inventoryQuantity: product.inStock ? 1 : 0,
        currentPrice: toRupees(product.priceStart),
        originalPrice: toRupees(product.priceEnd ?? product.priceStart),
        specialPrice: product.hasActiveSpecial
          ? toRupees(product.priceStart)
          : null,
        thumbnail: product.thumbnail,
        images: [],
        optionValues: [],
      },
    ],

    options: [],
    tabs: [],
    priceStart: toRupees(product.priceStart),
    priceEnd: product.priceEnd ? toRupees(product.priceEnd) : null,

    averageRating: 0,
    reviewsCount: 0,
    ordersCount: 0,
    reviews: [],
    brand: {
      id: "",
      title: "",
      name: "",
      handle: "",
      slug: "",
      description: null,
      image: null,
      createdAt: new Date(0),
      updatedAt: new Date(0),
      deletedAt: null,
      metadata: null,
      createdById: null,
      createdBy: null,
      productCount: 0,
    },
    metaTitle: product.title,
    metaDescription: null,
    tags: [],
    _count: {
      lists: 0,
    },
  }) as IProduct;

export class ProductClient extends CrudClient<IProduct> {
  constructor() {
    super("store/products");
  }

  async one(slug: string) {
    return this.get<IProduct>(`/${encodeURIComponent(slug)}`);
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

  async getFrequentlyBoughtTogether(productId: string, limit: number = 4) {
    const response = await af.get<
      IApiResponse<IFrequentlyBoughtTogetherResponse>
    >(`/store/products/${productId}/fbt`, {
      params: { limit },
    });

    const products = response.data.data?.products ?? [];

    return {
      ...response,
      data: {
        ...response.data,
        data: products.map(mapFbtProductToProduct),
      },
    } as any;
  }
}
