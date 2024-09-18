import { AuthClient } from './clients/AuthClient';
import { CartClient } from './clients/CartClient';
import { ProductClient } from './clients/ProductClient';

export const api = {
	cart: new CartClient(),
	product: new ProductClient(),
	auth: new AuthClient(),
};
