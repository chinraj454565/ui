import { IBrand } from "./brand";
import {
  IProductAttribute,
  IProductAttributeValue,
} from "./product-attributes";
import { IProductReview } from "./product-review";
import { IUser } from "./user";

export interface IBreadcrumb {
  label: string;
  handle: string;
}

export interface IProduct {
  id: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  images: string[];
  thumbnail: string | null;

  breadCrumbs: IBreadcrumb[];

  handle: string | null;
  slug?: string | null;
  weight: number | null;
  height: number | null;
  width: number | null;
  length: number | null;
  hs_code: string | null;
  origin_country: string | null;
  mid_code: string | null;
  material: string | null;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  status: "ACTIVE" | "INACTIVE"; // Assuming other statuses are possible
  userId: string | null;
  productImages: IProductImages[];
  productCategories: Array<{ category: IProductCategory }>;
  productCollections: IProductCollection[];

  productValuesForAttribute: {
    productAttribute: IProductAttribute;
    productAttributeValue: IProductAttributeValue;
  }[];

  variants: IProductVariant[];
  options: IProductOption[];
  tabs: IProductTab[];
  priceStart: number;
  priceEnd: number | null;

  averageRating?: number | null;
  reviewsCount?: number | null;
  ordersCount?: number | null;

  reviews: IProductReview[];

  brand: IBrand;

  metaTitle: string | null;
  metaDescription: string | null;

  tags: {
    id: string;
    tag: ITag;
    productId: string;
    tagId: string;
  }[];

  _count: {
    lists: number;
  };
}

interface ITag {
  id: string;
  title: string;
  slug: string;
  description: string | null;
}

interface IProductTab {
  id: string;
  title: string;
  content: string;
  productId: string;
  product: IProduct;
  createdAt: string;
  updatedAt: string;
}

interface IProductThumbnail {
  id: string;
  url: string;
  alt: string;
  createdAt: string;
  updatedAt: string;
}

export interface IProductImages {
  id: string;
  productId: string;
  order: number;
  createdAt: string;
  updatedAt: string;
  createdById: string | null;
  image: string;
}

export interface IProductCategory {
  id: string;
  name: string;
  description: string | null;
  handle: string;
  image: string | null;
  parentId: string | null;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;
  rank: number;
  metadata: Record<string, any> | null;

  fullPath: string | null;

  parent: IProductCategory | null;
  children: IProductCategory[];
  products: IProduct[];

  createdById: string | null;
  createdBy: IUser | null;
}

interface IProductCollection {
  // Define properties based on your needs
}

export interface IProductVariant {
  id: string;
  productId: string;
  title: string;
  sku?: string | null;
  barcode?: string | null;
  ean?: string | null;
  upc?: string | null;
  inventoryQuantity: number;
  allowBackOrder?: boolean;
  manageInventory?: boolean;
  minQuantityPerCart?: number | null;
  maxQuantityPerCart?: number | null;
  hsCode?: string | null;
  originCountry?: string | null;
  midCode?: string | null;
  material?: string | null;
  weight?: number | null;
  height?: number | null;
  length?: number | null;
  width?: number | null;
  variantRank?: number;
  currentPrice?: number;
  originalPrice?: number;
  specialPrice?: number | null;
  salePrices?: { [key: string]: number };
  inventory?: number;
  metadata?: Record<string, unknown> | null;
  createdAt?: string;
  deletedAt?: string | null;
  updatedAt?: string;
  thumbnail?: string | null;

  images?: IProductImages[];
  createdById?: string | null;
  optionValues?: IProductOptionValue[];
}
export interface IProductOption {
  id: string;
  productId: string;
  title: string;
  metadata: Record<string, unknown> | null;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdById: string | null;
  values: IProductOptionValue[];
}

export interface IProductOptionValue {
  id: string;
  optionId: string;
  value: string;
  metadata: Record<string, unknown> | null;
  variantId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  createdById: string | null;
  productOption: IProductOption;
}

export interface IProductSubscribePayload {
  email: string;
  variantId: string;
}

export interface IProductSubscriptionStatus {
  isSubscribed: boolean;
}

export interface IProductSubscribeResponse {
  success: boolean;
  message: string;
  inStock: boolean;
}
