import { AuthClient } from './clients/AuthClient';
import { CartClient } from './clients/CartClient';
import { CustomerClient } from './clients/CustomerClient';
import { ProductClient } from './clients/ProductClient';

export const api = {
	cart: new CartClient(),
	product: new ProductClient(),
	auth: new AuthClient(),
	customer: new CustomerClient(),
};
