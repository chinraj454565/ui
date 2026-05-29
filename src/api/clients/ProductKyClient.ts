import { IProduct, IProductVariant } from "@/modules/types/product";
import { IBrand } from "@/modules/types/brand";
import { IApiResponse } from "../types";
import { KyCrudClient } from "./templates/KyCrudClient";

// Slim product item returned by the storefront search API.
// `/store/product-search` is the only public endpoint that exposes
// product data — there is no `GET /store/product/{slug}` on the new API.
interface ISearchVariant {
  id: string;
  sku: string | null;
  price: number | null;
  specialPrice: number | null;
  specialPriceStartDate: string | null;
  specialPriceEndDate: string | null;
  inventoryQuantity: number;
  minQuantityPerCart: number | null;
  maxQuantityPerCart: number | null;
  thumbnail: string | null;
  images: string[];
  originalPrice: number | null;
  currentPrice: number | null;
  specialPriceActive: number | null;
}

interface ISearchProductItem {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  slug: string;
  thumbnail: string | null;
  images: string[];
  priceStart: number | null;
  priceEnd: number | null;
  brand: { id: string; slug: string; name: string } | null;
  inStock: boolean;
  hasActiveSpecial: boolean;
  variants: ISearchVariant[];
}

interface ISearchEnvelope {
  products: ISearchProductItem[];
  brands: { id: string; slug: string; name: string; productCount: number }[];
  ingredients: {
    id: string;
    slug: string;
    name: string;
    productCount: number;
  }[];
  attributes: unknown[];
}

const slugToKeywords = (slug: string) =>
  decodeURIComponent(slug).replace(/-/g, " ").trim();

const mapProductDetail = (payload: any): IProduct => {
  const product = payload.product;

  const productImages = [product.thumbnail, ...(product.images ?? [])]
    .filter(Boolean)
    .map((image: string, index: number) => ({
      id: `${product.id}-image-${index}`,
      productId: product.id,
      order: index,
      createdAt: product.createdAt ?? "",
      updatedAt: product.updatedAt ?? "",
      createdById: null,
      image,
    }));

  return {
    ...product,

    handle: product.slug,
    slug: product.slug,

    status: product.status?.toUpperCase?.() ?? "ACTIVE",

    hs_code: product.hsCode ?? null,
    origin_country: product.countryOfOrigin ?? null,
    mid_code: product.midCode ?? null,

    breadCrumbs: [],

    productImages,

    brand: payload.vendor
      ? {
          id: payload.vendor.id,
          title: payload.vendor.name,
          name: payload.vendor.name,
          handle: payload.vendor.slug,
          slug: payload.vendor.slug,
          description: null,
          image: payload.vendor.logo,
          createdAt: new Date(0),
          updatedAt: new Date(0),
          deletedAt: null,
          metadata: null,
          createdById: null,
          createdBy: null,
          productCount: 0,
        }
      : null,

    productCategories: [],
    productCollections: [],
    productValuesForAttribute: [],

    options: (payload.options ?? []).map((option: any) => ({
      id: option.id,
      productId: product.id,
      title: option.name,
      metadata: null,
      createdAt: "",
      updatedAt: "",
      deletedAt: null,
      createdById: null,
      values: option.values ?? [],
    })),

    variants: (payload.variants ?? []).map((variant: any) => {
      const originalPrice = toRupees(variant.price);
      const specialPrice =
        variant.specialPrice && variant.specialPrice > 0
          ? toRupees(variant.specialPrice)
          : null;

      return {
        ...variant,
        inventoryQuantity:
          variant.inventory?.availableQuantity ??
          variant.inventory?.quantityOnHand ??
          0,
        allowBackOrder: variant.inventory?.allowBackorder ?? false,
        manageInventory: variant.inventory?.trackInventory ?? true,
        originalPrice,
        specialPrice,
        currentPrice: specialPrice ?? originalPrice,
        thumbnail: variant.thumbnail ?? product.thumbnail,
        images: (variant.images ?? []).map((image: string, index: number) => ({
          id: `${variant.id}-image-${index}`,
          productId: product.id,
          order: index,
          createdAt: variant.createdAt ?? "",
          updatedAt: variant.updatedAt ?? "",
          createdById: null,
          image,
        })),
        optionValues: variant.optionValues ?? [],
      };
    }),

    tabs: (payload.tabs ?? [])
      .filter((tab: any) => tab.isActive !== false)
      .map((tab: any) => ({
        id: tab.id,
        title: tab.title,
        content: tab.body ?? "",
        productId: tab.productId,
        product: product as IProduct,
        createdAt: tab.createdAt,
        updatedAt: tab.updatedAt,
      })),

    priceStart: toRupees(payload.variants?.[0]?.price),
    priceEnd: null,

    reviews: [],
    tags: [],
    averageRating: null,
    reviewsCount: null,
    ordersCount: null,

    metaTitle: product.metaTitle || product.title,
    metaDescription: product.metaDescription || product.subtitle || "",

    _count: {
      lists: 0,
    },
  };
};

// Search API returns money in integer minor units (paise). The detail-page
// UI (Amount.tsx etc.) expects rupees, so convert at the adapter boundary.
const toRupees = (paise: number | null | undefined): number =>
  Math.floor(((paise ?? 0) as number) / 100);

const adaptVariant = (v: ISearchVariant): IProductVariant => ({
  id: v.id,
  productId: "",
  title: "",
  sku: v.sku ?? null,
  inventoryQuantity: v.inventoryQuantity,
  minQuantityPerCart: v.minQuantityPerCart ?? null,
  maxQuantityPerCart: v.maxQuantityPerCart ?? null,
  currentPrice: toRupees(v.currentPrice),
  originalPrice: toRupees(v.originalPrice),
  specialPrice: v.specialPrice == null ? null : toRupees(v.specialPrice),
  thumbnail: v.thumbnail ?? null,
  images: (v.images ?? []).map((image, i) => ({
    id: `${v.id}-img-${i}`,
    productId: "",
    order: i,
    createdAt: "",
    updatedAt: "",
    createdById: null,
    image,
  })),
  optionValues: [],
});

const adaptSearchItemToProduct = (item: ISearchProductItem): IProduct => {
  const productImages = (item.images ?? []).map((image, i) => ({
    id: `${item.id}-img-${i}`,
    productId: item.id,
    order: i,
    createdAt: "",
    updatedAt: "",
    createdById: null,
    image,
  }));

  const brand: IBrand = item.brand
    ? {
        id: item.brand.id,
        title: item.brand.name,
        name: item.brand.name,
        handle: item.brand.slug,
        slug: item.brand.slug,
        description: null,
        image: null,
        createdAt: new Date(0),
        updatedAt: new Date(0),
        deletedAt: null,
        metadata: null,
        createdById: null,
        createdBy: null,
        productCount: 0,
      }
    : ({
        id: "",
        title: "",
        handle: "",
        description: null,
        image: null,
        createdAt: new Date(0),
        updatedAt: new Date(0),
        deletedAt: null,
        metadata: null,
        createdById: null,
        createdBy: null,
        productCount: 0,
      } as IBrand);

  return {
    id: item.id,
    title: item.title,
    subtitle: item.subtitle ?? null,
    description: item.description ?? null,
    images: item.images ?? [],
    thumbnail: item.thumbnail ?? null,
    breadCrumbs: [],
    handle: item.slug,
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
    productImages,
    productCategories: [],
    productCollections: [],
    productValuesForAttribute: [],
    variants: (item.variants ?? []).map(adaptVariant),
    options: [],
    tabs: [],
    priceStart: toRupees(item.priceStart),
    priceEnd: item.priceEnd == null ? null : toRupees(item.priceEnd),
    averageRating: null,
    reviewsCount: null,
    ordersCount: null,
    reviews: [],
    brand,
    metaTitle: item.title,
    metaDescription: item.subtitle ?? null,
    tags: [],
    _count: { lists: 0 },
  };
};

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/products");
  }

  // Resolve a product detail by slug via the storefront product-search API.
  // The slug is not a queryable field, so we feed the hyphenated slug as
  // free-text keywords to Typesense and pick the row whose `slug` matches
  // exactly.
  //   async one(slug: string): Promise<IApiResponse<IProduct>> {
  //     const q = slugToKeywords(slug)
  //     const res = await this.get<ISearchEnvelope>("", {
  //       searchParams: { q, limit: 20 },
  //       cache: "no-store",
  //       next: {
  //         tags: [`product/${slug}`],
  //       },
  //     })

  //     const products = res.data?.products ?? []
  //     const match =
  //       products.find((p) => p.slug === slug) ??
  //       products.find((p) => p.slug?.toLowerCase() === slug.toLowerCase()) ??
  //       null

  //     if (!match) {
  //       return {
  //         success: false,
  //         statusCode: 404,
  //         data: null,
  //         errors: { message: "Product not found" },
  //         path: "",
  //         message: "Resource not found",
  //       }
  //     }

  //     return {
  //       ...res,
  //       data: adaptSearchItemToProduct(match),
  //     } as IApiResponse<IProduct>
  //   }
  // }

  // to map the response data to needed data

  async one(slug: string): Promise<IApiResponse<IProduct>> {
    const res = await this.get<any>(`/${encodeURIComponent(slug)}`, {
      cache: "no-store",
      next: {
        tags: [`product/${slug}`],
      },
    });

    if (!res.data) {
      return {
        ...res,
        data: null,
      };
    }

    return {
      ...res,
      data: mapProductDetail(res.data),
    };
  }
}
