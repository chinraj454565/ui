import { AuthClient } from './clients/AuthClient';
import { CartClient } from './clients/CartClient';

export const api = {
	cart: new CartClient(),
	auth: new AuthClient(),
};
