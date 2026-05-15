import { IProduct, IProductVariant } from "@/modules/types/product"
import { IBrand } from "@/modules/types/brand"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

// Slim product item returned by the storefront search API.
// `/store/product-search` is the only public endpoint that exposes
// product data — there is no `GET /store/product/{slug}` on the new API.
interface ISearchVariant {
  id: string
  sku: string | null
  price: number | null
  specialPrice: number | null
  specialPriceStartDate: string | null
  specialPriceEndDate: string | null
  inventoryQuantity: number
  minQuantityPerCart: number | null
  maxQuantityPerCart: number | null
  thumbnail: string | null
  images: string[]
  originalPrice: number | null
  currentPrice: number | null
  specialPriceActive: number | null
}

interface ISearchProductItem {
  id: string
  title: string
  subtitle: string | null
  description: string | null
  slug: string
  thumbnail: string | null
  images: string[]
  priceStart: number | null
  priceEnd: number | null
  brand: { id: string; slug: string; name: string } | null
  inStock: boolean
  hasActiveSpecial: boolean
  variants: ISearchVariant[]
}

interface ISearchEnvelope {
  products: ISearchProductItem[]
  brands: { id: string; slug: string; name: string; productCount: number }[]
  ingredients: { id: string; slug: string; name: string; productCount: number }[]
  attributes: unknown[]
}

const slugToKeywords = (slug: string) =>
  decodeURIComponent(slug).replace(/-/g, " ").trim()

// Search API returns money in integer minor units (paise). The detail-page
// UI (Amount.tsx etc.) expects rupees, so convert at the adapter boundary.
const toRupees = (paise: number | null | undefined): number =>
  Math.floor(((paise ?? 0) as number) / 100)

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
})

const adaptSearchItemToProduct = (item: ISearchProductItem): IProduct => {
  const productImages = (item.images ?? []).map((image, i) => ({
    id: `${item.id}-img-${i}`,
    productId: item.id,
    order: i,
    createdAt: "",
    updatedAt: "",
    createdById: null,
    image,
  }))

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
      } as IBrand)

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
  }
}

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/product-search")
  }

  // Resolve a product detail by slug via the storefront product-search API.
  // The slug is not a queryable field, so we feed the hyphenated slug as
  // free-text keywords to Typesense and pick the row whose `slug` matches
  // exactly.
  async one(slug: string): Promise<IApiResponse<IProduct>> {
    const q = slugToKeywords(slug)
    const res = await this.get<ISearchEnvelope>("", {
      searchParams: { q, limit: 20 },
      cache: "no-store",
      next: {
        tags: [`product/${slug}`],
      },
    })

    const products = res.data?.products ?? []
    const match =
      products.find((p) => p.slug === slug) ??
      products.find((p) => p.slug?.toLowerCase() === slug.toLowerCase()) ??
      null

    if (!match) {
      return {
        success: false,
        statusCode: 404,
        data: null,
        errors: { message: "Product not found" },
        path: "",
        message: "Resource not found",
      }
    }

    return {
      ...res,
      data: adaptSearchItemToProduct(match),
    } as IApiResponse<IProduct>
  }
}
