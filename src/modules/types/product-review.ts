import { ICustomer } from "./customer";
import { IProduct } from "./product";

export interface IProductReviewImage {
  id: string;
  reviewId: string;
  imagePath: string;
  order: number;
  isVisible: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface IProductReview {
  id: string;
  productId: string;
  customerId: string;
  rating: number;
  title: string;
  comment: string;
  isPurchased: boolean;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date | null;

  firstName: string;
  lastName: string;

  customer?: ICustomer;
  product?: IProduct;
  images?: IProductReviewImage[];
}

export interface IAverageRating {
  averageRating: number;
  totalReviews: number;
  ratingCounts: {
    [key: number]: number;
  };
}

// This interface can be used for creating a new review
export interface ICreateProductReview {
  productId: string;
  rating: number;
  title?: string;
  comment?: string;
  imagePaths?: string[];
}

// This interface can be used for updating an existing review
export interface IUpdateProductReview {
  rating?: number;
  title?: string;
  comment?: string;
}

// This interface represents the structure of the response when fetching reviews
export interface IProductReviewsResponse {
  data: IProductReview[];
  total: number;
}

// This interface represents the structure of the average rating response
export interface IAverageRatingResponse {
  averageRating: number;
}
