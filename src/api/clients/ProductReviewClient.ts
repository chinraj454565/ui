import { IAverageRating, IProductReview } from "@/modules/types/product-review";
import { CrudClient } from "./templates/CrudClient";
import { AxiosResponse } from "axios";
import { IApiParams, IApiResponse } from "../types";

// export class ProductReviewClient extends CrudClient<IProductReview> {
//   constructor() {
//     // super('store/product-review');
//     super("store");
//   }

//   //   async hasCustomerReviewedProduct(productId: string) {
//   //     return this.get(`/check-review/${productId}`);
//   //   }

//   //   async getAverageRating(
//   //     productId: string,
//   //   ): Promise<AxiosResponse<IApiResponse<IAverageRating>>> {
//   //     return this.get(`/product/${productId}/average-rating`);
//   //   }

//   //   async getProductReviews(
//   //     productId: string,
//   //     params: IApiParams,
//   //   ): Promise<AxiosResponse<IApiResponse<IProductReview[]>>> {
//   //     return this.get(`/product/${productId}`, { params });
//   //   }

//   //api.instadost.com review api modulation

//   async hasCustomerReviewedProduct(productId: string) {
//     return this.get(`/product-review/check-review/${productId}`);
//   }

//   async getAverageRating(
//     productId: string,
//   ): Promise<AxiosResponse<IApiResponse<IAverageRating>>> {
//     return this.get(`/product-review/product/${productId}/average-rating`);
//   }

//   async getProductReviews(
//     productId: string,
//     params: IApiParams,
//   ): Promise<AxiosResponse<IApiResponse<IProductReview[]>>> {
//     return this.get(`/product-review/product/${productId}`, { params });
//   }

//   async getStoreProductReviews(
//     productId: string,
//     params: IApiParams & { orderBy?: "newest" | "oldest" },
//   ): Promise<AxiosResponse<IApiResponse<IProductReview[]>>> {
//     return this.get(`/products/${productId}/reviews`, { params });
//   }
//   //exit
// }

// src/api/clients/ProductReviewClient.ts

//mapper function differ field names

const mapStoreReview = (review: any): IProductReview => ({
  ...review,
  rating: review.stars,
  comment: review.content,
  isPurchased: review.isVerifiedPurchase,
  firstName: review.authorFirstName ?? "",
  lastName: review.authorLastName ?? "",
  images:
    review.images?.map((image: any) => ({
      id: image.id,
      reviewId: review.id,
      imagePath: image.url,
      order: image.sortOrder,
      isVisible: true,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
    })) ?? [],
});

const mapStoreAggregate = (aggregate: any): IAverageRating => ({
  averageRating: aggregate.avg,
  totalReviews: aggregate.count,
  ratingCounts: aggregate.distribution,
});

type StoreReviewImageInput = {
  url: string;
  sortOrder: number;
};

type CreateStoreReviewPayload = {
  title?: string;
  content?: string;
  stars: number;
  recommended?: boolean | null;
  images?: StoreReviewImageInput[];
};

export class ProductReviewClient extends CrudClient<IProductReview> {
  constructor() {
    super("store");
  }

  async getStoreProductReviews(
    productId: string,
    params: IApiParams & { orderBy?: "newest" | "oldest" },
  ): Promise<AxiosResponse<IApiResponse<IProductReview[]>>> {
    const response = await this.get<any>(`/products/${productId}/reviews`, {
      params,
    });

    const rawData = response.data.data;

    response.data.data = Array.isArray(rawData)
      ? rawData.map(mapStoreReview)
      : rawData
        ? [mapStoreReview(rawData)]
        : [];

    return response as AxiosResponse<IApiResponse<IProductReview[]>>;
  }

  async createStoreProductReview(
    productId: string,
    data: CreateStoreReviewPayload,
  ): Promise<AxiosResponse<IApiResponse<IProductReview>>> {
    const response = await this.post<any>(
      `/products/${productId}/reviews`,
      data,
    );

    if (response.data.data) {
      response.data.data = mapStoreReview(response.data.data);
    }

    return response as AxiosResponse<IApiResponse<IProductReview>>;
  }

  async getStoreProductReviewAggregate(
    productId: string,
  ): Promise<AxiosResponse<IApiResponse<IAverageRating>>> {
    const response = await this.get<any>(
      `/products/${productId}/reviews/aggregate`,
    );

    if (response.data.data) {
      response.data.data = mapStoreAggregate(response.data.data);
    }

    return response as AxiosResponse<IApiResponse<IAverageRating>>;
  }
}
