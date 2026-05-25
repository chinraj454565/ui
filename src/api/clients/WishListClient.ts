// import { IUserList, IUserListProduct } from "@/modules/types/user-list"
// import { IApiParams } from "../types"
// import { CrudClient } from "./templates/CrudClient"

// export class WishListClient extends CrudClient<IUserList> {
//   constructor() {
//     super("store/user-list/wishlist")
//   }

//   products(params: IApiParams) {
//     return this.get<IUserListProduct[]>(`/products`, { params })
//   }

//   add(variantId: string) {
//     return this.post<IUserList>(`/product/${variantId}`)
//   }

//   isProductInWishlist(variantId: string) {
//     return this.get<{ inWishlist: boolean }>(`/product/${variantId}`)
//   }

//   removeFromWishlist(variantId: string) {
//     return this.delete<IUserList>(`/product/${variantId}`)
//   }

//   count() {
//     return this.get<{
//       count: string
//     }>("/product/count")
//   }
// }

import { IUserListProduct } from "@/modules/types/user-list";
import { AxiosResponse } from "axios";
import { IApiParams, IApiResponse } from "../types";
import { CrudClient } from "./templates/CrudClient";

type StoreWishlistMetadata = {
  total: number;
  limit: number;
  offset: number;
  hasMore: boolean;
};

type StoreWishlistItemDto = {
  variantId: string;
  productId: string;
  vendorId: string;
  productName: string;
  variantName: string | null;
  thumbnail: string | null;
  currentPrice: number | null;
  regularPrice: number | null;
  specialPrice: number | null;
  isInStock: boolean;
  addedAt: string;
};

type StoreWishlistContainsDto = {
  membership: Record<string, boolean>;
};

type StoreWishlistResponse<T> = {
  success: boolean;
  statusCode: number;
  data: T | null;
  errors: Record<string, string>;
  path: string;
  message: string;
  meta?: IApiResponse<Record<string, never>>["meta"];
  metadata?: StoreWishlistMetadata;
};

const toRupees = (value: number | null) =>
  value == null ? null : Math.floor(value / 100);

const mapStoreWishlistItem = (
  item: StoreWishlistItemDto,
): IUserListProduct => ({
  id: item.variantId,
  variantId: item.variantId,
  productId: item.productId,
  vendorId: item.vendorId,
  productName: item.productName,
  variantName: item.variantName,
  thumbnail: item.thumbnail,
  currentPrice: toRupees(item.currentPrice),
  regularPrice: toRupees(item.regularPrice),
  specialPrice: toRupees(item.specialPrice),
  isInStock: item.isInStock,
  addedAt: item.addedAt,
});

const toLegacyMeta = (
  metadata: StoreWishlistMetadata | undefined,
  itemsCount: number,
) => {
  const total = metadata?.total ?? 0;
  const perPage = metadata?.limit ?? 20;
  const currentPage = Math.floor((metadata?.offset ?? 0) / perPage) + 1;
  const lastPage = Math.max(1, Math.ceil(total / perPage));

  return {
    total,
    items: itemsCount,
    currentPage,
    perPage,
    lastPage,
    hasMore: metadata?.hasMore ?? currentPage < lastPage,
  };
};

const adaptWishlistItemResponse = (
  response: AxiosResponse<StoreWishlistResponse<StoreWishlistItemDto>>,
): AxiosResponse<IApiResponse<IUserListProduct>> => {
  // ...response,
  // data: {
  //   ...response.data,
  //   data: response.data.data ? mapStoreWishlistItem(response.data.data) : null,
  // },
  // Option 1: remove backend metadata from this single-item response
  const { metadata, ...body } = response.data;

  return {
    ...response,
    data: {
      ...body,
      data: response.data.data
        ? mapStoreWishlistItem(response.data.data)
        : null,
    },
  };
};

const adaptWishlistListResponse = (
  response: AxiosResponse<StoreWishlistResponse<StoreWishlistItemDto[]>>,
): AxiosResponse<IApiResponse<IUserListProduct[]>> => {
  const items = Array.isArray(response.data.data)
    ? response.data.data.map(mapStoreWishlistItem)
    : [];

  const meta = toLegacyMeta(response.data.metadata, items.length);

  return {
    ...response,
    data: {
      ...response.data,
      data: items,
      meta,
      metadata: response.data.metadata
        ? {
            ...response.data.metadata,
            ...meta,
          }
        : meta,
    },
  };
};

export class WishListClient extends CrudClient<Record<string, never>> {
  constructor() {
    super("store/wishlist");
  }

  async products(params: Pick<IApiParams, "page" | "limit">) {
    const response = await this.get<StoreWishlistItemDto[]>("", { params });

    return adaptWishlistListResponse(
      response as AxiosResponse<StoreWishlistResponse<StoreWishlistItemDto[]>>,
    );
  }

  async add(variantId: string) {
    const response = await this.post<
      StoreWishlistItemDto,
      { variantId: string }
    >("/items", { variantId });

    return adaptWishlistItemResponse(
      response as AxiosResponse<StoreWishlistResponse<StoreWishlistItemDto>>,
    );
  }

  async isProductInWishlist(variantId: string) {
    const response = await this.post<
      StoreWishlistContainsDto,
      { variantIds: string[] }
    >("/contains", { variantIds: [variantId] });

    return {
      ...response,
      data: {
        ...response.data,
        data: {
          inWishlist: !!response.data.data?.membership?.[variantId],
        },
      },
    } as AxiosResponse<IApiResponse<{ inWishlist: boolean }>>;
  }

  removeFromWishlist(variantId: string) {
    return this.delete<Record<string, never>>(`/items/${variantId}`);
  }

  clearWishlist() {
    return this.delete<Record<string, never>>("/items");
  }

  async count() {
    const response = await this.get<StoreWishlistItemDto[]>("", {
      params: { page: 1, limit: 1 },
    });

    const raw = response as AxiosResponse<
      StoreWishlistResponse<StoreWishlistItemDto[]>
    >;

    return {
      ...raw,
      data: {
        ...raw.data,
        data: {
          count: String(raw.data.metadata?.total ?? 0),
        },
      },
    } as AxiosResponse<IApiResponse<{ count: string }>>;
  }
}
