import { IBrand } from "@/modules/types/brand"
import { IProduct, IProductVariant } from "@/modules/types/product"
import { IApiResponse } from "../types"
import { KyCrudClient } from "./templates/KyCrudClient"

/* ------------------------------------------------------------------ *
 * Documented storefront product-detail contract                       *
 * GET /store/products/:slug  ->  data: ProductDetailEnvelope          *
 * (api.instadost.com/reference#api/tag/store-products)                *
 * ------------------------------------------------------------------ */

interface DetailInventory {
  trackInventory: boolean
  quantityOnHand: number | null
  reservedQuantity: number | null
  availableQuantity: number | null
  allowBackorder: boolean
  isOrderable: boolean
  stockStatus: string
}

interface DetailVariant {
  id: string
  productId: string
  vendorId: string
  thumbnail: string | null
  images: string[]
  price: number | null
  specialPrice: number | null
  specialPriceStart: string | null
  specialPriceEnd: string | null
  sku: string | null
  ean: string | null
  upc: string | null
  barcode: string | null
  hsnCode: string | null
  minQuantityPerCart: number | null
  maxQuantityPerCart: number | null
  sortOrder: number
  inventory: DetailInventory | null
  optionValues: unknown[]
}

interface DetailTab {
  id: string
  productId: string
  title: string
  body: string | null
  isActive: boolean
  sortOrder: number
  createdAt: string
  updatedAt: string
}

interface DetailProduct {
  id: string
  vendorId: string
  title: string
  slug: string
  subtitle: string | null
  description: string | null
  brandId: string | null
  primaryCategoryId: string | null
  material: string | null
  countryOfOrigin: string | null
  hsCode: string | null
  midCode: string | null
  thumbnail: string | null
  images: string[]
  metaTitle: string | null
  metaDescription: string | null
  status: string
  visibility: string
  createdAt: string
  updatedAt: string
}

interface ProductDetailEnvelope {
  product: DetailProduct
  options: { id: string; name: string; sortOrder: number; values: unknown[] }[]
  variants: DetailVariant[]
  tabs: DetailTab[]
  categoryIds: string[]
  tagIds: string[]
  ingredientIds: string[]
  vendor: { id: string; name: string; slug: string; logo: string | null }
}

// The detail API returns money in integer minor units (paise). The detail-page
// UI (Amount.tsx etc.) renders rupees directly, so convert at the boundary.
const toRupees = (paise: number | null | undefined): number =>
  Math.floor(((paise ?? 0) as number) / 100)

// A special price applies only when it is set (> 0) and the current time falls
// within its [start, end] window; otherwise the regular price is charged.
const isSpecialActive = (v: DetailVariant): boolean => {
  if (v.specialPrice == null || v.specialPrice <= 0) return false
  const now = Date.now()
  const start = v.specialPriceStart ? new Date(v.specialPriceStart).getTime() : null
  const end = v.specialPriceEnd ? new Date(v.specialPriceEnd).getTime() : null
  if (start != null && now < start) return false
  if (end != null && now > end) return false
  return true
}

const adaptVariant = (v: DetailVariant): IProductVariant => {
  const listPrice = v.price ?? 0
  const effective = isSpecialActive(v) ? v.specialPrice ?? listPrice : listPrice

  return {
    id: v.id,
    productId: v.productId ?? "",
    title: "",
    sku: v.sku ?? null,
    inventoryQuantity:
      v.inventory?.availableQuantity ?? v.inventory?.quantityOnHand ?? 0,
    minQuantityPerCart: v.minQuantityPerCart ?? null,
    maxQuantityPerCart: v.maxQuantityPerCart ?? null,
    currentPrice: toRupees(effective),
    originalPrice: toRupees(listPrice),
    specialPrice: v.specialPrice == null ? null : toRupees(v.specialPrice),
    thumbnail: v.thumbnail ?? null,
    images: (v.images ?? []).map((image, i) => ({
      id: `${v.id}-img-${i}`,
      productId: v.productId ?? "",
      order: i,
      createdAt: "",
      updatedAt: "",
      createdById: null,
      image,
    })),
    optionValues: [],
  }
}

const adaptEnvelopeToProduct = (env: ProductDetailEnvelope): IProduct => {
  const p = env.product

  const variants = (env.variants ?? [])
    .slice()
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map(adaptVariant)

  const prices = variants.map((v) => v.currentPrice ?? 0)
  const priceStart = prices.length ? Math.min(...prices) : 0
  const priceEnd = prices.length ? Math.max(...prices) : 0

  const productImages = (p.images ?? []).map((image, i) => ({
    id: `${p.id}-img-${i}`,
    productId: p.id,
    order: i,
    createdAt: "",
    updatedAt: "",
    createdById: null,
    image,
  }))

  // The detail endpoint exposes brandId only (no brand object). Keep a truthy
  // placeholder so the "About the Brand" gate still renders — that section
  // fetches the brand by the product handle, not from this object.
  const brand = {
    id: p.brandId ?? "",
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
  } as IBrand

  const tabs = (env.tabs ?? [])
    .filter((t) => t.isActive)
    .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0))
    .map((t) => ({
      id: t.id,
      title: t.title,
      content: t.body ?? "",
      productId: t.productId,
      createdAt: t.createdAt ?? "",
      updatedAt: t.updatedAt ?? "",
    })) as unknown as IProduct["tabs"]

  return {
    id: p.id,
    title: p.title,
    subtitle: p.subtitle ?? null,
    description: p.description ?? null,
    images: p.images ?? [],
    thumbnail: p.thumbnail ?? null,
    breadCrumbs: [],
    handle: p.slug,
    weight: null,
    height: null,
    width: null,
    length: null,
    hs_code: p.hsCode ?? null,
    origin_country: p.countryOfOrigin ?? null,
    mid_code: p.midCode ?? null,
    material: p.material ?? null,
    metadata: null,
    createdAt: p.createdAt ?? "",
    updatedAt: p.updatedAt ?? "",
    status: p.status === "active" ? "ACTIVE" : "INACTIVE",
    userId: null,
    productImages,
    productCategories: [],
    productCollections: [],
    productValuesForAttribute: [],
    variants,
    options: [],
    tabs,
    priceStart,
    priceEnd,
    averageRating: null,
    reviewsCount: null,
    ordersCount: null,
    reviews: [],
    brand,
    metaTitle: p.metaTitle || p.title,
    metaDescription: p.metaDescription || p.subtitle || null,
    tags: [],
    _count: { lists: 0 },
  }
}

export class ProductClient extends KyCrudClient<IProduct> {
  constructor() {
    super("store/products")
  }

  // Resolve a product detail by slug via the documented storefront endpoint
  // GET /store/products/:slug. Returns the same adapted IProduct shape the
  // detail page already consumes (prices in rupees, inventory flattened).
  async one(slug: string): Promise<IApiResponse<IProduct>> {
    const res = await this.get<ProductDetailEnvelope>(
      `/${encodeURIComponent(slug)}`,
      {
        cache: "no-store",
        next: {
          tags: [`product/${slug}`],
        },
      },
    )

    if (!res.data || !res.data.product) {
      return {
        success: false,
        statusCode: res.statusCode || 404,
        data: null,
        errors: { message: "Product not found" },
        path: "",
        message: "Resource not found",
      }
    }

    return {
      ...res,
      data: adaptEnvelopeToProduct(res.data),
    } as IApiResponse<IProduct>
  }
}
