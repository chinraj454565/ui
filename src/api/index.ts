import { AuthClient } from './clients/AuthClient';
import { BrandClient } from './clients/BrandClient';
import { CartClient } from './clients/CartClient';
import { CategoryClient } from './clients/CategoryClient';
import { CustomerClient } from './clients/CustomerClient';
import { ProductClient } from './clients/ProductClient';
import { ProductReviewClient } from './clients/ProductReviewClient';

export const api = {
	cart: new CartClient(),
	product: new ProductClient(),
	productReview: new ProductReviewClient(),
	category: new CategoryClient(),
	auth: new AuthClient(),
	customer: new CustomerClient(),
	brand: new BrandClient(),
};
