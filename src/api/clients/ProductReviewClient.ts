import { IAverageRating, IProductReview } from '@/modules/types/product-review';
import { CrudClient } from './templates/CrudClient';
import { AxiosResponse } from 'axios';
import { IApiParams, IApiResponse } from '../types';

export class ProductReviewClient extends CrudClient<IProductReview> {
	constructor() {
		super('store/product-review');
	}

	async hasCustomerReviewedProduct(productId: string) {
		return this.get(`/check-review/${productId}`);
	}

	async getAverageRating(
		productId: string
	): Promise<AxiosResponse<IApiResponse<IAverageRating>>> {
		return this.get(`/product/${productId}/average-rating`);
	}

	async getProductReviews(
		productId: string,
		params: IApiParams
	): Promise<AxiosResponse<IApiResponse<IProductReview[]>>> {
		return this.get(`/product/${productId}`, { params });
	}
}
